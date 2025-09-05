using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json;

public static class FilterEmployeesSolution
{
    /// <summary>
    /// Çalışan listesini filtreler ve istatistikleri JSON döndürür.
    /// Filtreler:
    /// - 25 <= Age <= 40
    /// - Department: "IT" veya "Finance"
    /// - 5000m <= Salary <= 9000m
    /// - HireDate > 2017-12-31
    /// Çıktı alanları: Names (uzunluk azalan + alfabetik), TotalSalary, AverageSalary(2 ondalık),
    /// MinSalary, MaxSalary, Count.
    /// </summary>
    public static string FilterEmployees(IEnumerable<(string Name, int Age, string Department, decimal Salary, DateTime HireDate)> employees)
    {
        if (employees is null)
            return SerializeResult(new List<(string Name, decimal Salary)>());

        var filtered = employees
            .Where(e => e.Age >= 25 && e.Age <= 40)
            .Where(e => e.Department == "IT" || e.Department == "Finance")
            .Where(e => e.Salary >= 5000m && e.Salary <= 9000m)
            .Where(e => e.HireDate > new DateTime(2017, 12, 31))
            .ToList();

        var names = filtered
            .Select(e => e.Name)
            .OrderByDescending(n => n.Length)
            .ThenBy(n => n)
            .ToList();

        return SerializeResult(filtered.Select(e => (e.Name, e.Salary)).ToList(), names);
    }

    // --- Helpers ---
    private static string SerializeResult(List<(string Name, decimal Salary)> items, List<string>? namesOverride = null)
    {
        var names = namesOverride ?? items.Select(i => i.Name).OrderByDescending(n => n.Length).ThenBy(n => n).ToList();

        decimal total = items.Sum(i => i.Salary);
        decimal avg = items.Count > 0 ? Math.Round(items.Average(i => i.Salary), 2) : 0m;
        decimal min = items.Count > 0 ? items.Min(i => i.Salary) : 0m;
        decimal max = items.Count > 0 ? items.Max(i => i.Salary) : 0m;

        var result = new Dictionary<string, object>
        {
            ["Names"] = names,
            ["TotalSalary"] = total,
            ["AverageSalary"] = avg,
            ["MinSalary"] = min,
            ["MaxSalary"] = max,
            ["Count"] = items.Count
        };

        return JsonSerializer.Serialize(result);
    }
}
