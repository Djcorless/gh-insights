import { useMemo } from "react";
import {
  PieChart, Pie, Cell,
  BarChart, Bar,
  LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer,
} from "recharts";
import type { GitHubRepo } from "../../api/types";
import {
  languageBreakdown,
  topStarredRepos,
  reposCreatedPerYear,
} from "../../utils/chartData";
import { EmptyState } from "../../components/EmptyState";
import { ChartCard } from "./ChartCard";
import { CHART_COLORS } from "./colors";

export default function Charts({ repos }: { repos: GitHubRepo[] }) {
  const languages = useMemo(() => languageBreakdown(repos), [repos]);
  const stars = useMemo(() => topStarredRepos(repos), [repos]);
  const years = useMemo(() => reposCreatedPerYear(repos), [repos]);

  const languageTotal = languages.reduce((sum, d) => sum + d.value, 0);
  const peakYear = years.reduce(
    (best, d) => (d.value > best.value ? d : best),
    years[0] ?? { name: "", value: 0 }
  );

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {/* Language breakdown */}
      {languages.length === 0 ? (
        <EmptyState message="No language data for these repositories." />
      ) : (
        <ChartCard
          title="Languages"
          summary={`Repositories by language: ${languages
            .map((d) => `${d.name} ${d.value} of ${languageTotal}`)
            .join(", ")}.`}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={languages}
                dataKey="value"
                nameKey="name"
                innerRadius="50%"
                outerRadius="80%"
                paddingAngle={2}
                label
              >
                {languages.map((d, i) => (
                  <Cell key={d.name} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      )}

      {/* Top starred */}
      {stars.length === 0 ? (
        <EmptyState message="None of these repositories have stars yet." />
      ) : (
        <ChartCard
          title="Most starred repositories"
          summary={`${stars[0].name} has the most stars (${stars[0].value}). Showing the top ${stars.length} starred repositories.`}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stars} layout="vertical" margin={{ left: 8, right: 16 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" allowDecimals={false} />
              <YAxis
                type="category"
                dataKey="name"
                width={110}
                tick={{ fontSize: 12 }}
              />
              <Tooltip />
              <Bar dataKey="value" name="Stars" fill={CHART_COLORS[0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      )}

      {/* Repos created per year */}
      {years.length > 0 && (
        <ChartCard
          title="Repositories created per year"
          className="lg:col-span-2"
          summary={`Repositories were created between ${years[0].name} and ${years[years.length - 1].name}. The busiest year was ${peakYear.name} with ${peakYear.value}.`}
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={years} margin={{ left: 0, right: 16, top: 8 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                name="Repos created"
                stroke={CHART_COLORS[0]}
                strokeWidth={2}
                dot
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      )}
    </div>
  );
}