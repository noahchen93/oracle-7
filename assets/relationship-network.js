document.addEventListener('DOMContentLoaded', function() {
    if (!document.getElementById('network-graph')) return;
    
    const relationshipData = {
        nodes: [
            // Trump at the center
            { id: "trump", name: "Donald Trump", group: "core", size: 40 },
            
            // Core Team
            { id: "pence", name: "Mike Pence", group: "core", size: 25 },
            { id: "pompeo", name: "Mike Pompeo", group: "core", size: 25 },
            { id: "mnuchin", name: "Steven Mnuchin", group: "core", size: 25 },
            { id: "lighthizer", name: "Robert Lighthizer", group: "core", size: 25 },
            { id: "barr", name: "William Barr", group: "core", size: 25 },
            { id: "ross", name: "Wilbur Ross", group: "core", size: 25 },
            { id: "miller", name: "Stephen Miller", group: "core", size: 25 },
            { id: "pottinger", name: "Matt Pottinger", group: "core", size: 22 },
            { id: "kudlow", name: "Larry Kudlow", group: "core", size: 22 },
            { id: "navarro", name: "Peter Navarro", group: "core", size: 22 },
            
            // Family
            { id: "ivanka", name: "Ivanka Trump", group: "family", size: 25 },
            { id: "jared", name: "Jared Kushner", group: "family", size: 25 },
            { id: "melania", name: "Melania Trump", group: "family", size: 22 },
            { id: "don_jr", name: "Donald Trump Jr.", group: "family", size: 22 },
            { id: "eric", name: "Eric Trump", group: "family", size: 20 },
            
            // Domestic Political Allies
            { id: "mcconnell", name: "Mitch McConnell", group: "domestic", size: 25 },
            { id: "graham", name: "Lindsey Graham", group: "domestic", size: 22 },
            { id: "jordan", name: "Jim Jordan", group: "domestic", size: 20 },
            { id: "nunes", name: "Devin Nunes", group: "domestic", size: 20 },
            { id: "meadows", name: "Mark Meadows", group: "domestic", size: 22 },
            { id: "gaetz", name: "Matt Gaetz", group: "domestic", size: 18 },
            
            // Domestic Political Opponents
            { id: "pelosi", name: "Nancy Pelosi", group: "opposition", size: 25 },
            { id: "schumer", name: "Chuck Schumer", group: "opposition", size: 22 },
            { id: "schiff", name: "Adam Schiff", group: "opposition", size: 22 },
            { id: "clinton", name: "Hillary Clinton", group: "opposition", size: 25 },
            { id: "biden", name: "Joe Biden", group: "opposition", size: 25 },
            { id: "romney", name: "Mitt Romney", group: "opposition", size: 20 },
            
            // International Leaders - Allies
            { id: "johnson", name: "Boris Johnson", group: "int_ally", size: 25 },
            { id: "abe", name: "Shinzo Abe", group: "int_ally", size: 25 },
            { id: "netanyahu", name: "Benjamin Netanyahu", group: "int_ally", size: 25 },
            { id: "modi", name: "Narendra Modi", group: "int_ally", size: 22 },
            { id: "bin_salman", name: "Mohammed bin Salman", group: "int_ally", size: 22 },
            
            // International Leaders - Complex Relations
            { id: "putin", name: "Vladimir Putin", group: "int_complex", size: 25 },
            { id: "kim", name: "Kim Jong-un", group: "int_complex", size: 25 },
            { id: "erdogan", name: "Recep Tayyip Erdoğan", group: "int_complex", size: 22 },
            
            // International Leaders - Adversaries
            { id: "xi", name: "Xi Jinping", group: "int_adversary", size: 25 },
            { id: "merkel", name: "Angela Merkel", group: "int_adversary", size: 25 },
            { id: "macron", name: "Emmanuel Macron", group: "int_adversary", size: 22 },
            { id: "trudeau", name: "Justin Trudeau", group: "int_adversary", size: 22 },
            { id: "rouhani", name: "Hassan Rouhani", group: "int_adversary", size: 22 }
        ],
        links: [
            // Core Team connections
            { source: "trump", target: "pence", value: 9, type: "official" },
            { source: "trump", target: "pompeo", value: 9, type: "official" },
            { source: "trump", target: "mnuchin", value: 8, type: "official" },
            { source: "trump", target: "lighthizer", value: 8, type: "official" },
            { source: "trump", target: "barr", value: 7, type: "official" },
            { source: "trump", target: "ross", value: 7, type: "official" },
            { source: "trump", target: "miller", value: 8, type: "official" },
            { source: "trump", target: "pottinger", value: 6, type: "official" },
            { source: "trump", target: "kudlow", value: 7, type: "official" },
            { source: "trump", target: "navarro", value: 7, type: "official" },
            
            // Family connections
            { source: "trump", target: "ivanka", value: 10, type: "family" },
            { source: "trump", target: "jared", value: 9, type: "family" },
            { source: "trump", target: "melania", value: 8, type: "family" },
            { source: "trump", target: "don_jr", value: 9, type: "family" },
            { source: "trump", target: "eric", value: 8, type: "family" },
            { source: "ivanka", target: "jared", value: 10, type: "family" },
            
            // Domestic Political Allies connections
            { source: "trump", target: "mcconnell", value: 7, type: "political" },
            { source: "trump", target: "graham", value: 8, type: "political" },
            { source: "trump", target: "jordan", value: 8, type: "political" },
            { source: "trump", target: "nunes", value: 7, type: "political" },
            { source: "trump", target: "meadows", value: 8, type: "political" },
            { source: "trump", target: "gaetz", value: 7, type: "political" },
            
            // Domestic Political Opponents connections
            { source: "trump", target: "pelosi", value: 8, type: "opposition" },
            { source: "trump", target: "schumer", value: 7, type: "opposition" },
            { source: "trump", target: "schiff", value: 8, type: "opposition" },
            { source: "trump", target: "clinton", value: 9, type: "opposition" },
            { source: "trump", target: "biden", value: 9, type: "opposition" },
            { source: "trump", target: "romney", value: 7, type: "opposition" },
            
            // International Leaders - Allies connections
            { source: "trump", target: "johnson", value: 8, type: "international" },
            { source: "trump", target: "abe", value: 9, type: "international" },
            { source: "trump", target: "netanyahu", value: 9, type: "international" },
            { source: "trump", target: "modi", value: 7, type: "international" },
            { source: "trump", target: "bin_salman", value: 8, type: "international" },
            
            // International Leaders - Complex Relations connections
            { source: "trump", target: "putin", value: 8, type: "complex" },
            { source: "trump", target: "kim", value: 8, type: "complex" },
            { source: "trump", target: "erdogan", value: 7, type: "complex" },
            
            // International Leaders - Adversaries connections
            { source: "trump", target: "xi", value: 9, type: "adversarial" },
            { source: "trump", target: "merkel", value: 8, type: "adversarial" },
            { source: "trump", target: "macron", value: 7, type: "adversarial" },
            { source: "trump", target: "trudeau", value: 7, type: "adversarial" },
            { source: "trump", target: "rouhani", value: 8, type: "adversarial" },
            
            // Core team interconnections
            { source: "pompeo", target: "pence", value: 6, type: "official" },
            { source: "pompeo", target: "pottinger", value: 7, type: "official" },
            { source: "pompeo", target: "lighthizer", value: 6, type: "official" },
            { source: "mnuchin", target: "lighthizer", value: 7, type: "official" },
            { source: "mnuchin", target: "kudlow", value: 7, type: "official" },
            { source: "jared", target: "pompeo", value: 6, type: "mixed" },
            { source: "jared", target: "mnuchin", value: 6, type: "mixed" },
            { source: "ivanka", target: "pompeo", value: 5, type: "mixed" },
            
            // Congressional interconnections
            { source: "mcconnell", target: "graham", value: 7, type: "political" },
            { source: "jordan", target: "meadows", value: 8, type: "political" },
            { source: "jordan", target: "gaetz", value: 7, type: "political" },
            { source: "pelosi", target: "schumer", value: 8, type: "political" },
            { source: "pelosi", target: "schiff", value: 8, type: "political" },
            { source: "biden", target: "pelosi", value: 7, type: "political" },
            { source: "biden", target: "schumer", value: 7, type: "political" },
            
            // China policy connections
            { source: "pompeo", target: "pottinger", value: 8, type: "official" },
            { source: "lighthizer", target: "navarro", value: 7, type: "official" },
            { source: "pompeo", target: "xi", value: 6, type: "adversarial" },
            { source: "lighthizer", target: "xi", value: 6, type: "adversarial" },
            { source: "pottinger", target: "xi", value: 5, type: "adversarial" },
            
            // Trade war connections
            { source: "lighthizer", target: "ross", value: 7, type: "official" },
            { source: "lighthizer", target: "navarro", value: 8, type: "official" },
            { source: "lighthizer", target: "kudlow", value: 7, type: "official" },
            { source: "navarro", target: "kudlow", value: 6, type: "official" }
        ]
    };
    
    // Initialize graph
    const Graph = ForceGraph()
        (document.getElementById('network-graph'))
        .graphData(relationshipData)
        .nodeId('id')
        .nodeVal('size')
        .nodeLabel(node => node.name)
        .nodeColor(node => {
            const colors = {
                'core': '#1e40af',
                'family': '#2563eb',
                'domestic': '#047857',
                'opposition': '#991b1b',
                'int_ally': '#7c3aed',
                'int_complex': '#d97706',
                'int_adversary': '#dc2626'
            };
            return colors[node.group] || '#94a3b8';
        })
        .linkWidth(link => Math.sqrt(link.value) * 0.5)
        .linkColor(link => {
            const colors = {
                'official': '#475569',
                'family': '#60a5fa',
                'political': '#047857',
                'opposition': '#991b1b',
                'international': '#7c3aed',
                'complex': '#d97706',
                'adversarial': '#dc2626',
                'mixed': '#8b5cf6'
            };
            return colors[link.type] || '#94a3b8';
        })
        .nodeCanvasObject((node, ctx, globalScale) => {
            const label = node.name;
            const fontSize = 12/globalScale;
            ctx.font = `${fontSize}px Inter`;
            const textWidth = ctx.measureText(label).width;
            const bckgDimensions = [textWidth, fontSize].map(n => n + fontSize * 0.6);

            ctx.beginPath();
            ctx.arc(node.x, node.y, node.size / 2.5 / globalScale, 0, 2 * Math.PI);
            ctx.fillStyle = Graph.nodeColor()(node);
            ctx.fill();
            
            if (globalScale > 0.4) {
                ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
                ctx.fillRect(node.x - bckgDimensions[0] / 2, node.y + node.size / 2.5 / globalScale + fontSize * 0.2, bckgDimensions[0], bckgDimensions[1]);

                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillStyle = '#1e293b';
                ctx.fillText(label, node.x, node.y + node.size / 2.5 / globalScale + fontSize * 0.8);
            }
        })
        .d3Force('charge', d3.forceManyBody().strength(-120))
        .d3Force('center', d3.forceCenter())
        .d3Force('link', d3.forceLink().distance(link => 100 / Math.sqrt(link.value)))
        .onNodeClick(node => {
            // Center view on node
            Graph.centerAt(node.x, node.y, 1000);
            Graph.zoom(2, 1000);
        });
    
    // Make graph responsive
    window.addEventListener('resize', () => {
        Graph.width(document.getElementById('network-graph').clientWidth);
    });
    
    // Export function to update network type
    window.updateNetworkGraph = function(type) {
        let filteredData = {
            nodes: [...relationshipData.nodes],
            links: [...relationshipData.links]
        };
        
        if (type === 'domestic') {
            filteredData.nodes = relationshipData.nodes.filter(node => 
                ['core', 'family', 'domestic', 'opposition'].includes(node.group));
                
            filteredData.links = relationshipData.links.filter(link => {
                const sourceNode = relationshipData.nodes.find(n => n.id === link.source);
                const targetNode = relationshipData.nodes.find(n => n.id === link.target);
                
                return ['core', 'family', 'domestic', 'opposition'].includes(sourceNode?.group) && 
                       ['core', 'family', 'domestic', 'opposition'].includes(targetNode?.group);
            });
        } else if (type === 'international') {
            filteredData.nodes = relationshipData.nodes.filter(node => 
                ['core', 'int_ally', 'int_complex', 'int_adversary'].includes(node.group));
                
            filteredData.links = relationshipData.links.filter(link => {
                const sourceNode = relationshipData.nodes.find(n => n.id === link.source);
                const targetNode = relationshipData.nodes.find(n => n.id === link.target);
                
                return ['core', 'int_ally', 'int_complex', 'int_adversary'].includes(sourceNode?.group) && 
                       ['core', 'int_ally', 'int_complex', 'int_adversary'].includes(targetNode?.group);
            });
        }
        
        Graph.graphData(filteredData);
    };
});
