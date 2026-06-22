import { useStore } from './store';

export const SubmitButton = () => {
    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);

    const handleSubmit = async () => {
        try {
            const response = await fetch(
                'http://localhost:8000/pipelines/parse',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ nodes, edges }),
                }
            );

            if (!response.ok) {
                throw new Error(
                    `Request failed with status ${response.status}`
                );
            }

            const result = await response.json();

            alert(
                `Pipeline Analysis\n\n` +
                `Nodes: ${result.num_nodes}\n` +
                `Edges: ${result.num_edges}\n` +
                `DAG: ${result.is_dag ? 'Yes' : 'No'}`
            );
        } catch (error) {
            alert(`Unable to submit pipeline\n\n${error.message}`);
        }
    };

    return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '24px',
//                borderTop: '1px solid #1f2937',
                background: '#000000',
            }}
        >
           <button
    onClick={handleSubmit}
    style={{
        background: "transparent",
        color: "#ffffff",

        border: "1px solid #333333",

        height: "48px",
        minWidth: "220px",

        padding: "0 32px",

        borderRadius: "0px",

        fontSize: "12px",
        fontWeight: "600",

        textTransform: "uppercase",
        letterSpacing: "0.12em",

        cursor: "pointer",

        transition: "all 0.2s ease",

        fontFamily: "Inter, sans-serif",
    }}
    onMouseEnter={(e) => {
        e.currentTarget.style.background = "#ffffff";
        e.currentTarget.style.color = "#000000";
        e.currentTarget.style.borderColor = "#ffffff";
    }}
    onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.color = "#ffffff";
        e.currentTarget.style.borderColor = "#333333";
    }}
>
    Submit Pipeline →
</button>
        </div>
    );
};