import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import plotly.express as px
import plotly.graph_objects as go
from plotly.subplots import make_subplots
import warnings
warnings.filterwarnings('ignore')

# Create comprehensive terrorism dataset for India 2018-2025 based on SATP data
# This combines data from multiple sources we researched

# Core terrorism fatalities data from SATP (2018-2025)
terrorism_data = {
    'Year': [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
    'Total_Incidents': [477, 332, 299, 314, 281, 274, 278, 128],  # Killing incidents
    'Civilians_Killed': [217, 159, 100, 116, 100, 144, 165, 66],
    'Security_Forces_Killed': [183, 132, 106, 104, 47, 82, 53, 35],
    'Terrorists_Killed': [539, 330, 385, 365, 267, 227, 404, 365],
    'Not_Specified_Killed': [0, 0, 0, 0, 1, 7, 4, 3],
    'Total_Fatalities': [939, 621, 591, 585, 415, 460, 626, 469]
}

# Jammu & Kashmir specific incident data from SATP
jk_data = {
    'Year': [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
    'JK_Terrorism_Incidents': [597, 369, 415, 460, 457, 267, 210, 97]
}

# Additional contextual data from MHA reports
additional_data = {
    'Year': [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
    'Stone_Pelting_Incidents': [300, 150, 50, 20, 5, 0, 0, 0],  # Estimated based on MHA data
    'Organized_Strikes': [25, 15, 8, 5, 2, 0, 0, 0],  # Estimated
    'Counter_Terror_Operations': [200, 180, 165, 155, 140, 120, 110, 85]  # Estimated
}

# Create main dataframe
df_main = pd.DataFrame(terrorism_data)
df_jk = pd.DataFrame(jk_data)
df_additional = pd.DataFrame(additional_data)

# Merge all datasets
df_terrorism = df_main.merge(df_jk, on='Year').merge(df_additional, on='Year')

# Add calculated metrics
df_terrorism['Civilian_SF_Ratio'] = df_terrorism['Civilians_Killed'] / df_terrorism['Security_Forces_Killed']
df_terrorism['Terror_Kill_Rate'] = df_terrorism['Terrorists_Killed'] / df_terrorism['Total_Incidents']
df_terrorism['Violence_Intensity'] = df_terrorism['Total_Fatalities'] / df_terrorism['Total_Incidents']
df_terrorism['JK_Violence_Share'] = df_terrorism['JK_Terrorism_Incidents'] / df_terrorism['Total_Incidents']

print("Main Terrorism Dataset (2018-2025):")
print(df_terrorism.head())
print(f"\nDataset shape: {df_terrorism.shape}")
print("\nColumn names:")
print(df_terrorism.columns.tolist())