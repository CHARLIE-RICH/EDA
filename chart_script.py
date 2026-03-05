import pandas as pd
import plotly.graph_objects as go
import numpy as np

# Create DataFrame from the provided data
data = [{"Year": 2018, "Total_Incidents": 477, "Civilians_Killed": 217, "Security_Forces_Killed": 183, "Terrorists_Killed": 539, "Total_Fatalities": 939, "JK_Terrorism_Incidents": 597, "Violence_Intensity": 1.97}, 
        {"Year": 2019, "Total_Incidents": 332, "Civilians_Killed": 159, "Security_Forces_Killed": 132, "Terrorists_Killed": 330, "Total_Fatalities": 621, "JK_Terrorism_Incidents": 369, "Violence_Intensity": 1.87}, 
        {"Year": 2020, "Total_Incidents": 299, "Civilians_Killed": 100, "Security_Forces_Killed": 106, "Terrorists_Killed": 385, "Total_Fatalities": 591, "JK_Terrorism_Incidents": 415, "Violence_Intensity": 1.98}, 
        {"Year": 2021, "Total_Incidents": 314, "Civilians_Killed": 116, "Security_Forces_Killed": 104, "Terrorists_Killed": 365, "Total_Fatalities": 585, "JK_Terrorism_Incidents": 460, "Violence_Intensity": 1.86}, 
        {"Year": 2022, "Total_Incidents": 281, "Civilians_Killed": 100, "Security_Forces_Killed": 47, "Terrorists_Killed": 267, "Total_Fatalities": 415, "JK_Terrorism_Incidents": 457, "Violence_Intensity": 1.48}, 
        {"Year": 2023, "Total_Incidents": 274, "Civilians_Killed": 144, "Security_Forces_Killed": 82, "Terrorists_Killed": 227, "Total_Fatalities": 460, "JK_Terrorism_Incidents": 267, "Violence_Intensity": 1.68}, 
        {"Year": 2024, "Total_Incidents": 278, "Civilians_Killed": 165, "Security_Forces_Killed": 53, "Terrorists_Killed": 404, "Total_Fatalities": 626, "JK_Terrorism_Incidents": 210, "Violence_Intensity": 2.25}, 
        {"Year": 2025, "Total_Incidents": 128, "Civilians_Killed": 66, "Security_Forces_Killed": 35, "Terrorists_Killed": 365, "Total_Fatalities": 469, "JK_Terrorism_Incidents": 97, "Violence_Intensity": 3.66}]

df = pd.DataFrame(data)

# Create the figure
fig = go.Figure()

# Add stacked area chart for victim breakdown
fig.add_trace(go.Scatter(
    x=df['Year'], 
    y=df['Civilians_Killed'],
    mode='lines',
    name='Civilians',
    line=dict(color='#1FB8CD', width=0),
    fill='tozeroy',
    fillcolor='rgba(31, 184, 205, 0.6)',
    hovertemplate='<b>%{x}</b><br>Civilians: %{y}<extra></extra>'
))

fig.add_trace(go.Scatter(
    x=df['Year'], 
    y=df['Civilians_Killed'] + df['Security_Forces_Killed'],
    mode='lines',
    name='Security Forces',
    line=dict(color='#DB4545', width=0),
    fill='tonexty',
    fillcolor='rgba(219, 69, 69, 0.6)',
    hovertemplate='<b>%{x}</b><br>Security Forces: %{customdata}<extra></extra>',
    customdata=df['Security_Forces_Killed']
))

fig.add_trace(go.Scatter(
    x=df['Year'], 
    y=df['Total_Fatalities'],
    mode='lines',
    name='Terrorists',
    line=dict(color='#2E8B57', width=0),
    fill='tonexty',
    fillcolor='rgba(46, 139, 87, 0.6)',
    hovertemplate='<b>%{x}</b><br>Terrorists: %{customdata}<extra></extra>',
    customdata=df['Terrorists_Killed']
))

# Add total fatalities trend line
z = np.polyfit(df['Year'], df['Total_Fatalities'], 1)
p = np.poly1d(z)
fig.add_trace(go.Scatter(
    x=df['Year'], 
    y=p(df['Year']),
    mode='lines',
    name='Total Trend',
    line=dict(color='#5D878F', width=3, dash='dash'),
    hovertemplate='<b>%{x}</b><br>Trend: %{y:.0f}<extra></extra>'
))

# Add markers for key policy points
fig.add_trace(go.Scatter(
    x=[2022], 
    y=[415],
    mode='markers',
    name='Policy Impact',
    marker=dict(color='#D2BA4C', size=12, symbol='star'),
    hovertemplate='<b>2022</b><br>Low Fatalities<br>Policy Changes<extra></extra>'
))

# Update layout
fig.update_layout(
    title='India Terrorism Fatalities Analysis 2018-25',
    xaxis_title='Year',
    yaxis_title='Fatalities',
    legend=dict(orientation='h', yanchor='bottom', y=1.08, xanchor='center', x=0.5)
)

# Update traces to follow guidelines
fig.update_traces(cliponaxis=False)

# Save the chart
fig.write_image("chart.png")
fig.write_image("chart.svg", format="svg")