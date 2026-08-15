# Career Graph

A graph-based career exploration application that models relationships between **developers, technologies, roles, and career paths**. The application uses a graph database to make it possible to explore direct and multi-hop relationships between different career entities.

## 🚀 Use Case

The **Career Graph** helps developers understand how technologies and skills are connected to different career paths.

For example, instead of simply storing:

> Developer → knows → React

the graph can represent richer relationships such as:

> Developer → knows → React → related to → JavaScript → used in → Frontend Development

This allows the application to answer relationship-based questions and discover connections that would be difficult to represent with a traditional relational structure.

### Example use cases

* Find technologies associated with a developer.
* Find developers who know a particular technology.
* Explore relationships between technologies.
* Discover multi-hop career paths.
* Understand how one technology connects to another through the graph.
* Visualize career-related relationships interactively.

---

## 🤔 Why a Graph Database?

Career data is naturally **highly connected**. A developer can know multiple technologies, a technology can be related to other technologies, and technologies can be associated with multiple career paths.

A relational database can represent these relationships using multiple tables and JOINs, but as the number of relationships grows, the queries can become increasingly complex.

A graph database such as **Neo4j** represents entities as nodes and their connections as relationships.

For example:

```text
(Developer)
     |
     | KNOWS
     ↓
(Technology)
     |
     | RELATED_TO
     ↓
(Technology)
     |
     | USED_IN
     ↓
(Career)
```

### Advantages for this project

* **Natural representation of relationships** — nodes and relationships directly model the domain.
* **Efficient relationship traversal** — Neo4j is designed to traverse connected data.
* **Multi-hop queries** — relationships can be explored across multiple levels.
* **Flexible data model** — new node and relationship types can be added without restructuring multiple tables.
* **Better visualization** — graph relationships can be displayed directly to help users understand connections.

---

## 🧩 Data Model

The application uses a graph model consisting of entities such as developers, technologies, and career-related concepts.

### Core nodes

* `Developer`
* `Technology`
* `Career`

### Core relationships

* `KNOWS`
* `RELATED_TO`
* `USED_IN`

A simplified representation of the model is:

```text
                    ┌──────────────┐
                    │   Developer  │
                    └──────┬───────┘
                           │
                         KNOWS
                           │
                           ▼
                    ┌──────────────┐
                    │ Technology   │
                    └──────┬───────┘
                           │
                      RELATED_TO
                           │
                           ▼
                    ┌──────────────┐
                    │ Technology   │
                    └──────┬───────┘
                           │
                         USED_IN
                           │
                           ▼
                    ┌──────────────┐
                    │    Career    │
                    └──────────────┘
```

### Example graph

```text
(John:Developer)
      │
      ├──[:KNOWS]──>(React)
      │
      ├──[:KNOWS]──>(JavaScript)
      │
      └──[:KNOWS]──>(Node.js)
                         │
                         ├──[:RELATED_TO]──>(Express.js)
                         │
                         └──[:RELATED_TO]──>(MongoDB)
```

---

## 🛠️ Tech Stack

* **Frontend:** Next.js / React
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **Database:** Neo4j
* **Query Language:** Cypher
* **Seed Data:** TypeScript
* **Runtime:** Node.js

---

# ⚙️ Setup and Run

## 1. Clone the repository

```bash
git clone <your-repository-url>
cd career-graph
```

## 2. Install dependencies

```bash
npm install
```

## 3. Create a Neo4j database instance

The application requires a Neo4j database to store the career graph.

You can create a free Neo4j Aura database through the Neo4j Cloud platform.

1. Create or sign in to your Neo4j account.
2. Create a new **AuraDB** instance.
3. Choose the appropriate database configuration.
4. Give your database a name.
5. Set a database password.
6. Wait for the instance to become available.
7. Copy the database connection URI, username, and password.

You will need:

```text
NEO4J_URI
NEO4J_USERNAME
NEO4J_PASSWORD
```

> **Important:** Do not commit your database password or other credentials to Git.

## 4. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEO4J_URI=your_neo4j_uri
NEO4J_USERNAME=your_neo4j_username
NEO4J_PASSWORD=your_neo4j_password
```

For deployment, configure these values through the hosting platform's environment-variable settings instead of committing `.env.local`.

## 5. Seed the database

After configuring the Neo4j connection, populate the database with the project's initial graph data:

```bash
npm run seed
```

The seed script creates the required nodes and relationships.

## 6. Start the development server

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

---

# 🔎 Main Graph Queries

The application uses **Cypher** to retrieve and traverse graph data.

## 1. Find technologies known by a developer

```cypher
MATCH (d:Developer {name: $developer})-[:KNOWS]->(t:Technology)
RETURN d, t
```

This query starts from a developer and follows `KNOWS` relationships to find their technologies.

---

## 2. Find developers who know a technology

```cypher
MATCH (d:Developer)-[:KNOWS]->(t:Technology {name: $technology})
RETURN d, t
```

This performs the traversal in the opposite direction and finds developers associated with a particular technology.

---

## 3. Find related technologies

```cypher
MATCH (t:Technology {name: $technology})-[:RELATED_TO]->(related:Technology)
RETURN t, related
```

This query discovers technologies directly connected to another technology.

---

## 4. Multi-hop relationship query

One of the important features of the application is exploring relationships across multiple hops.

For example:

```cypher
MATCH path =
  (d:Developer)-[:KNOWS]->(t1:Technology)
  -[:RELATED_TO]->(t2:Technology)
RETURN path
```

This allows the application to discover a path such as:

```text
Developer
   ↓
React
   ↓
JavaScript
```

Rather than retrieving only directly connected nodes, the graph can traverse multiple relationships.

---

## 5. Find a path between two technologies

```cypher
MATCH path =
  shortestPath(
    (a:Technology {name: $source})-[*]-(b:Technology {name: $target})
  )
RETURN path
```

This can be used to explore how two technologies are connected through the career graph.

---

# 🖥️ Application Screenshots

### Career Graph Dashboard

![Career Graph Dashboard](./screenshots/dashboard.png)

The dashboard provides the main interface for exploring the career graph.

### Developer / Technology Graph

![Developer Technology Graph](./screenshots/developer-technology.png)

This view shows the relationships between developers and the technologies they know.

### Multi-hop Graph Exploration

![Multi-hop Graph](./screenshots/multi-hop.png)

The multi-hop view demonstrates how the application can traverse relationships across multiple nodes.

### Query / Results View

![Query Results](./screenshots/query-results.png)

This screen displays the results returned from the graph database.

> Add your actual screenshots to a `screenshots/` directory and update the filenames above to match your application.

---

# 📁 Project Structure

```text
career-graph/
├── src/
│   └── app/
│       ├── ...
│       └── scripts/
│           └── seed.ts
├── screenshots/
│   ├── dashboard.png
│   ├── developer-technology.png
│   ├── multi-hop.png
│   └── query-results.png
├── .env.local
├── package.json
└── README.md
```

---

# 🔐 Environment Variables

| Variable         | Description                   |
| ---------------- | ----------------------------- |
| `NEO4J_URI`      | Neo4j database connection URI |
| `NEO4J_USERNAME` | Neo4j database username       |
| `NEO4J_PASSWORD` | Neo4j database password       |

Never commit credentials to the repository.

---

# 📌 Future Improvements

* Add more career-related node types.
* Support more advanced multi-hop recommendations.
* Add filters for technologies and career paths.
* Improve graph visualization and interaction.
* Add authentication and personalized career graphs.
* Deploy the application with a production Neo4j instance.

---
