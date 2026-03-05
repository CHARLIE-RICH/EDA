import plotly.express as px
import plotly.graph_objects as go
import pandas as pd
import json

# Data from the provided JSON
data = {
    "attack_patterns": [
        {"Attack_Type": "IED/Bombing", "Total_Incidents_2018_2025": 1168, "Total_Fatalities": 1876, "Lethality_Rate": 1.61, "Percentage": 35.2},
        {"Attack_Type": "Armed Assault", "Total_Incidents_2018_2025": 836, "Total_Fatalities": 1254, "Lethality_Rate": 1.50, "Percentage": 25.1},
        {"Attack_Type": "Ambush", "Total_Incidents_2018_2025": 501, "Total_Fatalities": 902, "Lethality_Rate": 1.80, "Percentage": 15.1},
        {"Attack_Type": "Kidnapping", "Total_Incidents_2018_2025": 267, "Total_Fatalities": 320, "Lethality_Rate": 1.20, "Percentage": 8.0},
        {"Attack_Type": "Assassination", "Total_Incidents_2018_2025": 234, "Total_Fatalities": 281, "Lethality_Rate": 1.20, "Percentage": 7.0},
        {"Attack_Type": "Facility Attack", "Total_Incidents_2018_2025": 167, "Total_Fatalities": 234, "Lethality_Rate": 1.40, "Percentage": 5.0},
        {"Attack_Type": "Hijacking", "Total_Incidents_2018_2025": 67, "Total_Fatalities": 89, "Lethality_Rate": 1.33, "Percentage": 2.0},
        {"Attack_Type": "Other", "Total_Incidents_2018_2025": 100, "Total_Fatalities": 145, "Lethality_Rate": 1.45, "Percentage": 3.0}
    ]
}

# Convert to DataFrame
df = pd.DataFrame(data["attack_patterns"])

# Create abbreviated attack types for display (15 char limit)
abbreviations = {
    "IED/Bombing": "IED/Bomb",
    "Armed Assault": "Armed Assault",
    "Ambush": "Ambush", 
    "Kidnapping": "Kidnapping",
    "Assassination": "Assassination",
    "Facility Attack": "Facility Atk",
    "Hijacking": "Hijacking",
    "Other": "Other"
}

df['Attack_Abbrev'] = df['Attack_Type'].map(abbreviations)

# Create lethality categories with abbreviated names (15 char limit)
df['Lethality_Cat'] = df['Lethality_Rate'].apply(lambda x: 
    'High Lethality' if x >= 1.6 else 
    'Med Lethality' if x >= 1.4 else 
    'Low Lethality')

df['Lethality_Abbrev'] = df['Lethality_Cat'].apply(lambda x:
    'High (≥1.6)' if x == 'High Lethality' else
    'Med (≥1.4)' if x == 'Med Lethality' else
    'Low (<1.4)')

# Prepare data for sunburst
sunburst_data = []

# Add root level
sunburst_data.append({
    'ids': 'root',
    'labels': 'Attack Types',
    'parents': '',
    'values': df['Percentage'].sum(),
    'customdata': [0, 0, 0]
})

# Add lethality categories
for cat in df['Lethality_Cat'].unique():
    cat_data = df[df['Lethality_Cat'] == cat]
    abbrev = cat_data['Lethality_Abbrev'].iloc[0]
    sunburst_data.append({
        'ids': cat,
        'labels': abbrev,
        'parents': 'root',
        'values': cat_data['Percentage'].sum(),
        'customdata': [cat_data['Lethality_Rate'].mean(), 
                      cat_data['Total_Fatalities'].sum(),
                      cat_data['Total_Incidents_2018_2025'].sum()]
    })

# Add individual attack types
for _, row in df.iterrows():
    sunburst_data.append({
        'ids': row['Attack_Type'],
        'labels': row['Attack_Abbrev'],
        'parents': row['Lethality_Cat'],
        'values': row['Percentage'],
        'customdata': [row['Lethality_Rate'], row['Total_Fatalities'], row['Total_Incidents_2018_2025']]
    })

# Convert to DataFrame for plotting
plot_df = pd.DataFrame(sunburst_data)

# Define colors for lethality categories using brand colors
color_map = {
    'High Lethality': '#DB4545',  # Bright red for high lethality
    'Med Lethality': '#D2BA4C',   # Moderate yellow for medium
    'Low Lethality': '#2E8B57'    # Sea green for low lethality
}

# Create color sequence for the sunburst
colors = []
for _, row in plot_df.iterrows():
    if row['parents'] == '':
        colors.append('#1FB8CD')  # Strong cyan for root
    elif row['parents'] == 'root':
        colors.append(color_map.get(row['ids'], '#5D878F'))
    else:
        colors.append(color_map.get(row['parents'], '#5D878F'))

# Create the sunburst chart
fig = go.Figure(go.Sunburst(
    ids=plot_df['ids'],
    labels=plot_df['labels'],
    parents=plot_df['parents'],
    values=plot_df['values'],
    branchvalues="total",
    marker=dict(colors=colors, line=dict(color="#FFFFFF", width=2)),
    hovertemplate='<b>%{label}</b><br>' +
                  'Percentage: %{value}%<br>' +
                  'Lethality: %{customdata[0]:.2f}<br>' +
                  'Fatalities: %{customdata[1]}<br>' +
                  'Incidents: %{customdata[2]}<br>' +
                  '<extra></extra>',
    customdata=plot_df['customdata'].tolist(),
    maxdepth=3,
    insidetextorientation='radial'
))

# Update layout with larger fonts and better spacing
fig.update_layout(
    title="Attack Hierarchy by Lethality Rate",
    font_size=14,
    uniformtext=dict(minsize=12, mode='hide')
)

# Save the chart
fig.write_image("chart.png")
fig.write_image("chart.svg", format="svg")

print("Enhanced sunburst chart created with improved readability and color coding")