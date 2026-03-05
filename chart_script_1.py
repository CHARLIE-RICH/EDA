import pandas as pd
import plotly.graph_objects as go

# Load the data
data = {
    "State": ["Jammu & Kashmir", "Chhattisgarh", "Jharkhand", "Odisha", "Bihar", "West Bengal", 
              "Assam", "Manipur", "Nagaland", "Tripura", "Maharashtra", "Punjab", 
              "Uttar Pradesh", "Karnataka", "Kerala"],
    "Total_Incidents_2018_2025": [2872, 4141, 563, 373, 243, 191, 164, 113, 62, 50, 27, 15, 25, 10, 5],
    "Violence_Level": ["Very High", "Very High", "High", "High", "Medium", "Medium", "Medium", 
                       "Medium", "Low", "Low", "Low", "Low", "Low", "Very Low", "Very Low"],
    "Region": ["North", "Central", "East", "East", "East", "East", "Northeast", "Northeast", 
               "Northeast", "Northeast", "West", "North", "North", "South", "South"]
}

df = pd.DataFrame(data)

# Sort by total incidents and get top 10
df_sorted = df.sort_values('Total_Incidents_2018_2025', ascending=False).head(10)

# Format numbers with k for thousands
def abbreviate(x):
    if x >= 1e9:
        return f"{x/1e9:.2f}b"
    elif x >= 1e6:
        return f"{x/1e6:.2f}m"
    elif x >= 1e3:
        return f"{x/1e3:.2f}k"
    else:
        return str(x)

bar_labels = [abbreviate(v) for v in df_sorted['Total_Incidents_2018_2025']]

# Improved color sequence for clearer visual differentiation
color_seq = ['#DB4545', '#1FB8CD', '#2E8B57', '#D2BA4C', '#5D878F']
violence_order = ['Very High','High','Medium','Low','Very Low']
color_map = dict(zip(violence_order, color_seq))
bar_colors = [color_map.get(vl, '#5D878F') for vl in df_sorted['Violence_Level']]

fig = go.Figure(go.Bar(
    y=df_sorted['State'],
    x=df_sorted['Total_Incidents_2018_2025'],
    orientation='h',
    marker_color=bar_colors,
    text=bar_labels,
    textposition='outside',
    textfont_size=16,
    hovertemplate='<b>%{y}</b><br>Incid: %{x}<br>Level: %{customdata}<extra></extra>',
    customdata=df_sorted['Violence_Level'],
    name=''  # Empty name for single trace visual
))

# Custom legend
for i, vl in enumerate(violence_order):
    fig.add_bar(
        x=[None],
        y=[None],
        marker_color=color_seq[i],
        name=vl
    )

fig.update_layout(
    title='Terrorism Hotspots Top 10 States',
    xaxis_title='Incidents',
    yaxis_title='State',
    legend=dict(
        orientation='h',
        yanchor='bottom',
        y=1.05,
        xanchor='center',
        x=0.5,
        title='Violence Lv.'
    )
)
fig.update_traces(cliponaxis=False)
fig.update_yaxes(showgrid=False, ticksuffix="   ", automargin=True)
fig.update_xaxes(showgrid=True)

fig.write_image("terrorism_hotspots.png")
fig.write_image("terrorism_hotspots.svg", format="svg")
fig.show()