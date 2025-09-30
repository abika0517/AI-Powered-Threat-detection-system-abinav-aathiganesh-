import plotly.graph_objects as go

# Create comprehensive feature matrix based on exact instructions
plans_features = {
    "Basic": [
        "Basic threat detection",
        "Email phishing protection", 
        "Monthly vulnerability scans",
        "Email alerts",
        "Business hours support"
    ],
    "Professional": [
        "Advanced AI threat detection",
        "Real-time phishing & ransomware protection",
        "Weekly vulnerability assessments", 
        "Automated incident response",
        "CERT-In compliance reporting",
        "24/7 support",
        "SMS & email alerts"
    ],
    "Enterprise": [
        "Advanced AI with custom models",
        "Full threat protection suite",
        "Daily vulnerability monitoring",
        "Automated remediation", 
        "Custom compliance reporting",
        "Dedicated security analyst",
        "Priority support",
        "Integration with existing tools"
    ]
}

# Plan details
plan_details = {
    "Basic": {"price": "₹15,000/month", "devices": "Up to 25", "popular": False},
    "Professional": {"price": "₹35,000/month", "devices": "Up to 75", "popular": True},
    "Enterprise": {"price": "₹75,000/month", "devices": "Unlimited", "popular": False}
}

# Abbreviate features to meet 15 character limit while keeping clarity
feature_abbreviations = {
    "Basic threat detection": "Basic threats",
    "Email phishing protection": "Email phishing", 
    "Monthly vulnerability scans": "Monthly scans",
    "Email alerts": "Email alerts",
    "Business hours support": "Business hours",
    "Advanced AI threat detection": "Advanced AI",
    "Real-time phishing & ransomware protection": "Real-time protect",
    "Weekly vulnerability assessments": "Weekly assess", 
    "Automated incident response": "Auto incident",
    "CERT-In compliance reporting": "CERT-In comply",
    "24/7 support": "24/7 support",
    "SMS & email alerts": "SMS & email",
    "Advanced AI with custom models": "Custom AI",
    "Full threat protection suite": "Full protection",
    "Daily vulnerability monitoring": "Daily monitor",
    "Automated remediation": "Auto remediate", 
    "Custom compliance reporting": "Custom comply",
    "Dedicated security analyst": "Security analyst",
    "Priority support": "Priority support",
    "Integration with existing tools": "Integrations"
}

# Get all unique features across all plans
all_features = []
for features in plans_features.values():
    for feature in features:
        if feature not in all_features:
            all_features.append(feature)

# Build table data
plan_names = ["Basic", "Professional", "Enterprise"]
header_values = ["Feature"] + [f"{name}\n(Most Popular)" if plan_details[name]["popular"] else name for name in plan_names]
cell_values = []

# Add price row
price_row = ["Price"] + [plan_details[name]["price"] for name in plan_names]
cell_values.append(price_row)

# Add devices row  
devices_row = ["Devices"] + [plan_details[name]["devices"] for name in plan_names]
cell_values.append(devices_row)

# Add separator row
separator_row = ["Features", "---", "---", "---"]
cell_values.append(separator_row)

# Add feature rows
for feature in all_features:
    row = [feature_abbreviations.get(feature, feature[:15])]
    for plan_name in plan_names:
        if feature in plans_features[plan_name]:
            row.append("✓")
        else:
            row.append("—")
    cell_values.append(row)

# Transpose cell_values for plotly table format
transposed_cells = list(map(list, zip(*cell_values)))

# Create distinct colors for each plan
header_colors = ['#1FB8CD']  # Feature column header in cyan
header_colors.append('#2E8B57')  # Basic plan in green
header_colors.append('#DB4545')  # Professional (Most Popular) in red
header_colors.append('#5D878F')  # Enterprise in blue-gray

# Create cell colors with better differentiation
cell_colors = []
for i, col in enumerate(transposed_cells):
    if i == 0:  # Feature column
        cell_colors.append(['#f8f9fa'] * len(col))
    elif i == 1:  # Basic plan
        cell_colors.append(['#e8f5e8'] * len(col))  # Light green
    elif i == 2:  # Professional plan (most popular)
        cell_colors.append(['#ffebee'] * len(col))  # Light red
    else:  # Enterprise plan
        cell_colors.append(['#e3f2fd'] * len(col))  # Light blue

fig = go.Figure(data=[go.Table(
    header=dict(
        values=header_values,
        fill_color=header_colors,
        font=dict(color='white', size=13, family='Arial'),
        align="center",
        height=50,
        line=dict(color='white', width=2)
    ),
    cells=dict(
        values=transposed_cells,
        fill_color=cell_colors,
        font=dict(color='black', size=12, family='Arial'),
        align=["left", "center", "center", "center"],
        height=35,
        line=dict(color='white', width=1)
    )
)])

fig.update_layout(
    title="AI Cybersecurity Plans for SMBs"
)

# Save the chart
fig.write_image("pricing_table.png")
fig.write_image("pricing_table.svg", format="svg")