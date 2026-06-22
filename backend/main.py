from typing import Any, Dict, List

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


class PipelineNode(BaseModel):
    id: str
    type: str | None = None
    data: Dict[str, Any] | None = None
    position: Dict[str, Any] | None = None


class PipelineEdge(BaseModel):
    source: str
    target: str
    sourceHandle: str | None = None
    targetHandle: str | None = None
    type: str | None = None


class PipelinePayload(BaseModel):
    nodes: List[PipelineNode]
    edges: List[PipelineEdge]


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def is_dag(nodes: List[PipelineNode], edges: List[PipelineEdge]) -> bool:
    adjacency: Dict[str, List[str]] = {node.id: [] for node in nodes}
    indegree: Dict[str, int] = {node.id: 0 for node in nodes}

    for edge in edges:
        if edge.source not in adjacency or edge.target not in adjacency:
            continue

        adjacency[edge.source].append(edge.target)
        indegree[edge.target] += 1

    queue = [node_id for node_id, degree in indegree.items() if degree == 0]
    visited = 0

    while queue:
        current = queue.pop(0)
        visited += 1

        for neighbor in adjacency[current]:
            indegree[neighbor] -= 1
            if indegree[neighbor] == 0:
                queue.append(neighbor)

    return visited == len(nodes)


@app.post("/pipelines/parse")
def parse_pipeline(payload: PipelinePayload) -> Dict[str, Any]:
    return {
        "num_nodes": len(payload.nodes),
        "num_edges": len(payload.edges),
        "is_dag": is_dag(payload.nodes, payload.edges),
    }