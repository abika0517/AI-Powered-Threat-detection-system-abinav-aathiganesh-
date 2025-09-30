# Create a comprehensive cybersecurity platform architecture flowchart
diagram_code = """
flowchart TD
    subgraph DC["Data Collection Layer"]
        NT["Network Traffic"]
        ES["Endpoint Sensors"] 
        LC["Log Collection"]
        API["API Integrations"]
    end
    
    subgraph ML["AI/ML Processing Layer"]
        TF["TensorFlow Models"]
        PT["PyTorch Models"]
        TD["Threat Detection"]
        AD["Anomaly Detection"]
    end
    
    subgraph AL["Analysis Layer"]
        RA["Real-time Analysis"]
        TC["Threat Classification"]
        RS["Risk Assessment"]
        CM["Compliance Check"]
    end
    
    subgraph RL["Response Layer"]
        AR["Automated Response"]
        AG["Alert Generation"]
        IM["Incident Management"]
        RM["Remediation"]
    end
    
    subgraph PL["Presentation Layer"]
        DB["Dashboard"]
        MA["Mobile Apps"]
        RP["Reports"]
        NT2["Notifications"]
    end
    
    subgraph ST["Data Storage"]
        EL["Elasticsearch"]
        PG["PostgreSQL"]
        TI["Threat Intel DB"]
    end
    
    subgraph EX["External Integrations"]
        CI["CERT-In API"]
        EM["Email/SMS"]
        STool["Security Tools"]
    end
    
    %% Data Flow Connections
    DC --> ML
    ML --> AL
    AL --> RL
    RL --> PL
    
    %% Storage Connections
    DC --> ST
    ML --> ST
    AL --> ST
    RL --> ST
    ST --> PL
    
    %% External Connections
    RL --> EX
    PL --> EX
    EX --> RL
    
    %% Internal Layer Connections
    NT --> TF
    ES --> PT
    LC --> TD
    API --> AD
    
    TF --> RA
    PT --> TC
    TD --> RS
    AD --> CM
    
    RA --> AR
    TC --> AG
    RS --> IM
    CM --> RM
    
    AR --> DB
    AG --> MA
    IM --> RP
    RM --> NT2
"""

# Create the mermaid diagram
png_path, svg_path = create_mermaid_diagram(diagram_code, 'cybersecurity_architecture.png', 'cybersecurity_architecture.svg', width=1400, height=1000)
print(f"Chart saved as: {png_path} and {svg_path}")