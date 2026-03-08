from fastapi import FastAPI, Form
from fastapi.middleware.cors import CORSMiddleware
import json

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: str = Form(...)):
    data = json.loads(pipeline)
    nodes = data.get('nodes', [])
    edges = data.get('edges', [])
    
    num_nodes = len(nodes)
    num_edges = len(edges)
    
    # Adjacency list
    adj_list = {node['id']: [] for node in nodes}
    for edge in edges:
        source = edge.get('source')
        target = edge.get('target')
        if source in adj_list:
            adj_list[source].append(target)
            
    # Cycle detection
    visited = {node['id']: 0 for node in nodes} # 0=unvisited, 1=visiting, 2=visited
        
    def has_cycle(v):
        if visited[v] == 1:
            return True
        if visited[v] == 2:
            return False
        
        visited[v] = 1
        for neighbor in adj_list.get(v, []):
            if neighbor in visited and has_cycle(neighbor):
                return True
        visited[v] = 2
        return False
        
    is_dag = True
    for node in nodes:
        if visited[node['id']] == 0:
            if has_cycle(node['id']):
                is_dag = False
                break

    return {'num_nodes': num_nodes, 'num_edges': num_edges, 'is_dag': is_dag}
