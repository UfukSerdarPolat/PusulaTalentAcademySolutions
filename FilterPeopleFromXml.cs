using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json;
using System.Xml.Linq;

public static class FilterPeopleFromXmlSolution
{
    /// <summary>
    /// Verilen XML içindeki Person kayıtlarından şu kriterlere uyanları filtreler:
    /// - Age > 30
    /// - Department == "IT"
    /// - Salary > 5000
    /// - HireDate < 2019-01-01
    /// Sonucu JSON olarak {"Names":[...],"TotalSalary":...,"AverageSalary":...,"MaxSalary":...,"Count":...} döndürür.
    /// İsimler alfabetik sıralanır. Boş sonuçta sayısal alanlar 0 olur.
    /// </summary>
    public static string FilterPeopleFromXml(string xmlData)
    {
        // Boş veya geçersiz giriş için boş sonuç döndür
        if (string.IsNullOrWhiteSpace(xmlData))
            return SerializeResult(new List<(string Name, decimal Salary)>());

        var people = ParsePeople(xmlData);

        var filtered = people
            .Where(p => p.Age > 30)
            .Where(p => string.Equals(p.Department, "IT", StringComparison.Ordinal))
            .Where(p => p.Salary > 5000m)
            .Where(p => p.HireDate < new DateTime(2019, 1, 1))
            .ToList();

        return SerializeResult(filtered.Select(p => (p.Name, p.Salary)).ToList());
    }

    // --- Helpers ---
    private static List<Person> ParsePeople(string xmlData)
    {
        var list = new List<Person>();

        var doc = XDocument.Parse(xmlData);
        foreach (var x in doc.Descendants("Person"))
        {
            var person = new Person
            {
                Name = (string?)x.Element("Name") ?? string.Empty,
                Age = (int?)x.Element("Age") ?? 0,
                Department = (string?)x.Element("Department") ?? string.Empty,
                Salary = (decimal?)x.Element("Salary") ?? 0m,
                HireDate = DateTime.TryParse((string?)x.Element("HireDate"), out var d) ? d : DateTime.MinValue
            };
            list.Add(person);
        }

        return list;
    }

    private static string SerializeResult(List<(string Name, decimal Salary)> items)
    {
        var names = items.Select(i => i.Name).OrderBy(n => n).ToList();

        decimal total = items.Sum(i => i.Salary);
        decimal avg = items.Count > 0 ? Math.Round(items.Average(i => i.Salary), 2) : 0m;
        decimal max = items.Count > 0 ? items.Max(i => i.Salary) : 0m;

        var result = new Dictionary<string, object>
        {
            ["Names"] = names,
            ["TotalSalary"] = total,
            ["AverageSalary"] = avg,
            ["MaxSalary"] = max,
            ["Count"] = items.Count
        };

        return JsonSerializer.Serialize(result);
    }

    private sealed class Person
    {
        public string Name { get; set; } = string.Empty;
        public int Age { get; set; }
        public string Department { get; set; } = string.Empty;
        public decimal Salary { get; set; }
        public DateTime HireDate { get; set; }
    }
}
