import plotly.graph_objects as go
import plotly.express as px
import pandas as pd
import numpy as np

# Data from the provided JSON
historical_data = [
    {"Year": 2018, "Total_Fatalities": 939, "Trend_Index": 100, "Risk_Level": "High"},
    {"Year": 2019, "Total_Fatalities": 621, "Trend_Index": 82, "Risk_Level": "High"}, 
    {"Year": 2020, "Total_Fatalities": 591, "Trend_Index": 79, "Risk_Level": "Medium-High"},
    {"Year": 2021, "Total_Fatalities": 585, "Trend_Index": 78, "Risk_Level": "Medium-High"},
    {"Year": 2022, "Total_Fatalities": 415, "Trend_Index": 58, "Risk_Level": "Medium"},
    {"Year": 2023, "Total_Fatalities": 460, "Trend_Index": 62, "Risk_Level": "Medium"},
    {"Year": 2024, "Total_Fatalities": 626, "Trend_Index": 75, "Risk_Level": "Medium-High"},
    {"Year": 2025, "Total_Fatalities": 469, "Trend_Index": 62, "Risk_Level": "Medium"}
]

predictions_data = [
    {"Year": 2026, "Predicted_Fatalities": 520, "Lower_CI": 380, "Upper_CI": 660, "Confidence": 0.75},
    {"Year": 2027, "Predicted_Fatalities": 485, "Lower_CI": 340, "Upper_CI": 630, "Confidence": 0.65},
    {"Year": 2028, "Predicted_Fatalities": 450, "Lower_CI": 300, "Upper_CI": 600, "Confidence": 0.55}
]

# Convert to DataFrames
df_hist = pd.DataFrame(historical_data)
df_pred = pd.DataFrame(predictions_data)

# Create figure
fig = go.Figure()

# Add historical data
fig.add_trace(go.Scatter(
    x=df_hist['Year'],
    y=df_hist['Total_Fatalities'],
    mode='lines+markers',
    name='Historical',
    line=dict(color='#1FB8CD', width=3),
    marker=dict(size=8, color='#1FB8CD'),
    hovertemplate='Year: %{x}<br>Fatalities: %{y}<extra></extra>'
))

# Add prediction line
fig.add_trace(go.Scatter(
    x=df_pred['Year'],
    y=df_pred['Predicted_Fatalities'],
    mode='lines+markers',
    name='Forecast',
    line=dict(color='#DB4545', width=3, dash='dash'),
    marker=dict(size=8, color='#DB4545'),
    hovertemplate='Year: %{x}<br>Predicted: %{y}<extra></extra>'
))

# Add confidence interval
fig.add_trace(go.Scatter(
    x=df_pred['Year'].tolist() + df_pred['Year'][::-1].tolist(),
    y=df_pred['Upper_CI'].tolist() + df_pred['Lower_CI'][::-1].tolist(),
    fill='toself',
    fillcolor='rgba(219, 69, 69, 0.2)',
    line=dict(color='rgba(255,255,255,0)'),
    name='95% Conf Int',
    hoverinfo='skip'
))

# Update layout
fig.update_layout(
    title='Terror Fatality Forecast 2026-2028',
    xaxis_title='Year',
    yaxis_title='Fatalities',
    legend=dict(orientation='h', yanchor='bottom', y=1.05, xanchor='center', x=0.5),
    showlegend=True
)

# Update axes
fig.update_xaxes(
    range=[2018, 2028],
    dtick=1
)

fig.update_yaxes(
    tickformat='.0f'
)

# Apply cliponaxis=False
fig.update_traces(cliponaxis=False)

# Save as PNG and SVG
fig.write_image("forecast_chart.png")
fig.write_image("forecast_chart.svg", format="svg")

fig.show()