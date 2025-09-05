using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json;

public static class Solution
{
    public static string MaxIncreasingSubarrayAsJson(List<int> numbers)
    {
        if (numbers == null || numbers.Count < 2)
            return "[]";

        List<int>? best = null;
        int maxSum = int.MinValue;

        int start = 0;
        while (start < numbers.Count - 1)
        {
            List<int> run = new List<int> { numbers[start] };
            int i = start;
            while (i + 1 < numbers.Count && numbers[i + 1] > numbers[i])
            {
                run.Add(numbers[i + 1]);
                i++;
            }

            if (run.Count >= 2)
            {
                int sum = run.Sum();
                if (best == null || sum > maxSum)
                {
                    best = run;
                    maxSum = sum;
                }
            }

            start = (i == start) ? start + 1 : i + 1;
        }

        return best == null ? "[]" : JsonSerializer.Serialize(best);
    }
}
