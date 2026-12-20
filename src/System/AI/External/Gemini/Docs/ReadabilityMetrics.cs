// SPDX-License-Identifier: GPL-3.0-or-later
// Opossum Ride Adventure - Gemini Docs, Blogger & Slides Layout Metrics (C#)

using System;

namespace OpossumRide.Gemini.Media
{
    public static class DocumentReadabilityKernel
    {
        public static double EstimateReadingMinutes(int wordCount, double wordsPerMinute = 210.0)
        {
            if (wordCount <= 0) return 0.0;
            return Math.Round(wordCount / Math.Max(60.0, wordsPerMinute), 2);
        }
    }
}
