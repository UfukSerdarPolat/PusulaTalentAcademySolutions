using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json;

public static class Solution
{
    public static string LongestVowelSubsequenceAsJson(List<string> words)
    {
        if (words == null || words.Count == 0)
            return "[]";

        var vowels = new HashSet<char>{'a','e','i','o','u'};
        var results = new List<Dictionary<string, object>>();

        foreach (var word in words)
        {
            var seq = new string(word.Where(c => vowels.Contains(Char.ToLower(c))).ToArray());
            results.Add(new Dictionary<string, object>
            {
                {"word", word},
                {"sequence", seq},
                {"length", seq.Length}
            });
        }

        return JsonSerializer.Serialize(results);
    }
}
