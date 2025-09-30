import plotly.graph_objects as go

# Threat breakdown data
threat_data = {
    "Phishing": 561,
    "Malware": 374, 
    "Network Anomalies": 187,
    "Other": 125
}

threat_types = list(threat_data.keys())
threat_counts = list(threat_data.values())
total_threats = sum(threat_counts)

# Professional cybersecurity colors - blues and greens for security theme
colors = ['#1FB8CD', '#2E8B57', '#5D878F', '#D2BA4C']

fig = go.Figure(data=[go.Pie(
    labels=threat_types,
    values=threat_counts,
    hole=0.6,
    marker=dict(colors=colors, line=dict(color='#FFFFFF', width=2)),
    textinfo='label+percent',
    textposition='outside',
    textfont=dict(size=12),
    hovertemplate='<b>%{label}</b><br>Threats: %{value}<br>Percentage: %{percent}<extra></extra>'
)])

# Center content with key metrics
center_text = f"""<b style="font-size:18px">{total_threats:,}</b><br>
<span style="font-size:12px">Threats Blocked</span><br><br>
<span style="font-size:11px; color:#2E8B57"><b>Detection: 97.3%</b></span><br>
<span style="font-size:11px; color:#1FB8CD"><b>Uptime: 99.97%</b></span><br>
<span style="font-size:11px; color:#5D878F"><b>Response: 4.2s</b></span><br>
<span style="font-size:11px; color:#D2BA4C"><b>Compliance: 89%</b></span><br>
<span style="font-size:11px; color:#DB4545"><b>False Pos: 2.1%</b></span>"""

fig.add_annotation(
    text=center_text,
    x=0.5, y=0.5,
    showarrow=False,
    font=dict(family="Arial, sans-serif")
)

fig.update_layout(
    title="SOC Dashboard - Sep Threats",
    showlegend=True,
    legend=dict(
        orientation='h',
        yanchor='bottom',
        y=1.02,
        xanchor='center',
        x=0.5,
        font=dict(size=11)
    ),
    uniformtext_minsize=10,
    uniformtext_mode='hide'
)

# Save both PNG and SVG
fig.write_image("cybersecurity_dashboard.png")
fig.write_image("cybersecurity_dashboard.svg", format="svg")