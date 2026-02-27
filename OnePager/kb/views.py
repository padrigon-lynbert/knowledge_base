from operator import index

from django.shortcuts import render
from django.http import JsonResponse
import pandas as pd
import os

from OnePager import settings

# Create your views here.

def k_b(request):
    return render(request, 'kb.html') # this is the root page

# DATA = ["apple", "banana", "cherry", "date", "elderberry", "fig", "grape"]

# load file only once when server starts
file_path = os.path.join(settings.BASE_DIR, "kb/data/small_pager.xlsx")
df = pd.read_excel(file_path, sheet_name='KB Pricing')
df = df.dropna(how="all").reset_index(drop=2)
df = df.drop(index=0)
df = df.astype(object).where(pd.notnull(df), None)

DATA = df['Compay'].dropna().astype(str).tolist()

def search(request):
    term = request.GET.get('term', "").lower()
    results = [item for item in DATA if term in item.lower()]
    
    return JsonResponse({
        "results": results,
        "columns": df.columns.tolist(),
        })

def detail(request):
    name = request.GET.get("name")

    row = df[df["Compay"] == name]

    result = row.to_dict(orient="records")

    return JsonResponse({"data": result})
