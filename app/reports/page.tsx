import { BarChartCard } from '@/components/charts/bar-chart-card';
import { LineChartCard } from '@/components/charts/line-chart-card';
import { PageHeader } from '@/components/ui/page-header';
import { formatMonth } from '@/lib/utils';
import { getCompaniesReport, getStatusReport, getTopicsReport } from '@/lib/reports';

export default async function ReportsPage() {
  const [companiesReport, statusReport, topicsReport] = await Promise.all([
    getCompaniesReport(),
    getStatusReport(),
    getTopicsReport(),
  ]);

  return (
    <div>
      <PageHeader
        eyebrow="Admin View"
        title="Reporting and Analytics"
        description="These admin reports are generated dynamically with MongoDB aggregation pipelines. They show counts, trends, frequencies, and averages across internship experience submissions."
      />

      <div className="grid gap-6 xl:grid-cols-2">
        <BarChartCard
          title="Experiences by company"
          description="Submission volume for each company."
          data={companiesReport.byCompany.map((item) => ({ label: item._id, count: item.count }))}
          xKey="label"
          dataKey="count"
        />
        <BarChartCard
          title="Experiences by industry"
          description="How internship experiences are distributed across industries."
          data={companiesReport.byIndustry.map((item) => ({ label: item._id, count: item.count }))}
          xKey="label"
          dataKey="count"
        />
        <BarChartCard
          title="Experience volume by role category"
          description="Counts how many past internship experiences exist in each role category."
          data={companiesReport.reviewVolumeByRole.map((item) => ({
            label: item._id,
            count: item.count,
          }))}
          xKey="label"
          dataKey="count"
        />
        <BarChartCard
          title="Experiences by work type"
          description="Shows whether past experiences were remote, on-site, or hybrid."
          data={statusReport.byMode.map((item) => ({ label: item._id, count: item.count }))}
          xKey="label"
          dataKey="count"
        />
        <BarChartCard
          title="Most common technical topics asked"
          description="Topics extracted from internship experience notes."
          data={topicsReport.topics.map((item) => ({ label: item._id, count: item.count }))}
          xKey="label"
          dataKey="count"
        />
        <BarChartCard
          title="Most common good points"
          description="Positive patterns students mentioned across experiences."
          data={topicsReport.goodPoints.map((item) => ({ label: item._id, count: item.count }))}
          xKey="label"
          dataKey="count"
        />
        <BarChartCard
          title="Most common challenges"
          description="Repeated problems or concerns students mentioned."
          data={topicsReport.challenges.map((item) => ({ label: item._id, count: item.count }))}
          xKey="label"
          dataKey="count"
        />
        <BarChartCard
          title="Average difficulty by work type"
          description="Average difficulty score grouped by remote, on-site, and hybrid work types."
          data={statusReport.avgDifficultyByMode.map((item) => ({
            label: item._id,
            score: item.averageDifficulty,
          }))}
          xKey="label"
          dataKey="score"
        />
        <BarChartCard
          title="Distribution of task counts"
          description="Shows how many experiences had different numbers of recorded responsibilities."
          data={topicsReport.roundsDistribution.map((item) => ({
            label: `${item._id} tasks`,
            count: item.count,
          }))}
          xKey="label"
          dataKey="count"
        />
        <LineChartCard
          title="Trend of experiences by month"
          description="Monthly internship activity based on the recorded end date."
          data={statusReport.monthlyTrend.map((item) => ({
            month: formatMonth(item._id),
            count: item.count,
          }))}
          xKey="month"
          dataKey="count"
        />
      </div>
    </div>
  );
}
