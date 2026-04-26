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
        async with self.driver.session() as session:
            await session.run("MATCH (n) DETACH DELETE n")

    async def create_user(self, user_id: str, base_score: float = 0.0):
        async with self.driver.session() as session:
            await session.run(
                "MERGE (u:User {id: $id}) SET u.risk_score = $base_score, u.base_score = $base_score",
                id=user_id, base_score=base_score
            )

    async def create_transfer(self, from_id: str, to_id: str, amount: float):
        async with self.driver.session() as session:
            await session.run(
                """
                MATCH (a:User {id: $from_id})
                MATCH (b:User {id: $to_id})
                MERGE (a)-[r:TRANSFERS_TO {amount: $amount}]->(b)
                """,
                from_id=from_id, to_id=to_id, amount=amount
            )

    async def get_network_for_d3(self, user_id: str):
        """
        Retorna la red completa (2 niveles) con scores normalizados.
        """
        async with self.driver.session() as session:
            try:
                # Buscamos el nodo y sus conexiones hasta 2 saltos
                query = """
                MATCH (u:User {id: $id})
                OPTIONAL MATCH path = (u)-[:TRANSFERS_TO*1..2]-(neighbor)
                WITH u, collect(distinct neighbor) as neighbors, collect(distinct relationships(path)) as rel_sets
                
                // Extraer todos los nodos del camino
                WITH u, neighbors, [r in reduce(acc = [], s in rel_sets | acc + s) | {
                    source: startNode(r).id, 
                    target: endNode(r).id
                }] as all_links
                
                RETURN 
                    u.id as central_id, 
                    coalesce(u.risk_score, u.base_score, 0) as central_score,
                    [n in neighbors | {
                        id: n.id, 
                        risk_score: coalesce(n.risk_score, n.base_score, 0)
                    }] as neighbors,
                    all_links as links
                """
                result = await session.run(query, id=user_id)
                record = await result.single()
                
                if not record:
                    return {"nodes": [], "links": []}

                nodes = [{"id": record["central_id"], "risk_score": record["central_score"]}]
                seen_ids = {record["central_id"]}

                for n in record["neighbors"]:
                    if n["id"] and n["id"] not in seen_ids:
                        nodes.append({"id": n["id"], "risk_score": n["risk_score"]})
                        seen_ids.add(n["id"])
                
                # Limpiar links duplicados
                unique_links = []
                seen_links = set()
                for l in record["links"]:
                    link_key = f"{l['source']}-{l['target']}"
                    if link_key not in seen_links:
                        unique_links.append(l)
                        seen_links.add(link_key)

                return {"nodes": nodes, "links": unique_links}
            except Exception as e:
                print(f"GRAPH FETCH ERROR: {e}")
                return {"nodes": [{"id": user_id, "risk_score": 0}], "links": []}

graph_service = GraphService()
