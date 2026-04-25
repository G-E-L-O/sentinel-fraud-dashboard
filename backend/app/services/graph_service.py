from neo4j import AsyncGraphDatabase
from app.core.config import settings

class GraphService:
    def __init__(self):
        self.driver = AsyncGraphDatabase.driver(
            settings.NEO4J_URI, 
            auth=(settings.NEO4J_USER, settings.NEO4J_PASSWORD)
        )

    async def close(self):
        await self.driver.close()

    async def clear_full_graph(self):
        """
        Borra absolutamente todos los nodos y relaciones del grafo.
        ¡CUIDADO! Esta operación es destructiva.
        """
        async with self.driver.session() as session:
            await session.run("MATCH (n) DETACH DELETE n")

    async def create_user(self, user_id: str, base_score: float = 0.0):
        async with self.driver.session() as session:
            await session.run(
                "MERGE (u:User {id: $id}) SET u.base_score = $base_score",
                id=user_id, base_score=base_score
            )

    async def create_transfer(self, from_id: str, to_id: str, amount: float):
        async with self.driver.session() as session:
            await session.run(
                """
                MATCH (a:User {id: $from_id})
                MATCH (b:User {id: $to_id})
                MERGE (a)-[r:TRANSFERS_TO {amount: $amount, timestamp: datetime()}]->(b)
                """,
                from_id=from_id, to_id=to_id, amount=amount
            )

    async def get_neighbors(self, user_id: str):
        async with self.driver.session() as session:
            result = await session.run(
                """
                MATCH (u:User {id: $id})-[r:TRANSFERS_TO]-(neighbor)
                RETURN neighbor.id as id, coalesce(neighbor.risk_score, neighbor.base_score, 0.0) as risk_score
                """,
                id=user_id
            )
            return await result.data()

    async def get_subgraph(self, user_id: str, depth: int = 2):
        async with self.driver.session() as session:
            # Trae el nodo y sus conexiones hasta N niveles
            result = await session.run(
                """
                MATCH (u:User {id: $id})
                CALL apoc.path.subgraphAll(u, {maxDepth: $depth, relationshipFilter: 'TRANSFERS_TO'})
                YIELD nodes, relationships
                RETURN nodes, relationships
                """,
                id=user_id, depth=depth
            )
            return await result.data()

    async def get_network_for_d3(self, user_id: str, depth: int = 2):
        """
        Retorna la red de un usuario formateada para D3 (nodes/links).
        Usa Cypher estándar para máxima compatibilidad.
        """
        async with self.driver.session() as session:
            # Consulta Cypher estándar (sin dependencia de APOC)
            query = """
            MATCH (u:User {id: $id})
            OPTIONAL MATCH path = (u)-[:TRANSFERS_TO*1..2]-(connected)
            WITH u, collect(distinct path) as paths
            WITH 
                reduce(acc = [u], p in paths | acc + nodes(p)) as all_nodes,
                reduce(acc = [], p in paths | acc + relationships(p)) as all_rels
            UNWIND all_nodes as n
            UNWIND all_rels as r
            WITH collect(distinct n) as nodes, collect(distinct r) as rels
            RETURN 
                [node in nodes | {
                    id: node.id, 
                    label: node.id, 
                    risk_score: coalesce(node.risk_score, node.base_score, 0),
                    type: labels(node)[0]
                }] as nodes,
                [rel in rels | {
                    source: startNode(rel).id,
                    target: endNode(rel).id,
                    amount: coalesce(rel.amount, 0)
                }] as links
            """
            result = await session.run(query, id=user_id)
            record = await result.single()
            if not record or not record["nodes"]:
                # Fallback: al menos devolver el nodo inicial si no tiene conexiones
                return {
                    "nodes": [{"id": user_id, "label": user_id, "risk_score": 0, "type": "User"}],
                    "links": []
                }
            return {
                "nodes": record["nodes"],
                "links": record["links"]
            }

graph_service = GraphService()
