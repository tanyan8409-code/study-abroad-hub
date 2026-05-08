'use client'

import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316']

interface StatisticsChartsProps {
  studentCountData: any[]
  acceptanceRateData: any[]
  popularMajorData: any[]
  scholarshipData: any[]
  costData: any[]
  dict: any
  locale: 'zh' | 'en'
}

export default function StatisticsCharts({
  studentCountData,
  acceptanceRateData,
  popularMajorData,
  scholarshipData,
  costData,
  dict,
  locale,
}: StatisticsChartsProps) {
  // Process student count data for line chart
  const studentTrendData = studentCountData.reduce((acc: any[], item: any) => {
    const existing = acc.find((a: any) => a.year === item.year)
    if (existing) {
      existing[item.country] = item.data?.total || 0
    } else {
      acc.push({ year: item.year, [item.country]: item.data?.total || 0 })
    }
    return acc
  }, [])

  // Process acceptance rate data
  const acceptanceData = acceptanceRateData.reduce((acc: any[], item: any) => {
    const existing = acc.find((a: any) => a.year === item.year)
    if (existing) {
      existing[item.country] = item.data?.rate || 0
    } else {
      acc.push({ year: item.year, [item.country]: item.data?.rate || 0 })
    }
    return acc
  }, [])

  // Process popular major data for pie chart
  const majorData = popularMajorData[0]
    ? Object.entries(popularMajorData[0].data || {}).map(([name, value]) => ({ name, value: value as number }))
    : []

  // Process cost data for comparison
  const tuitionComparison = costData
    .filter((c: any) => c.category === 'tuition')
    .reduce((acc: any[], item: any) => {
      const uniName = locale === 'zh' ? item.universities?.name_zh : item.universities?.name_en
      const existing = acc.find((a: any) => a.university === uniName)
      if (existing) {
        existing[item.item] = item.amount
      } else {
        acc.push({ university: uniName, [item.item]: item.amount, country: item.universities?.country })
      }
      return acc
    }, [])

  const hasData = (data: any[]) => data.length > 0

  return (
    <div className="space-y-8">
      {/* Student Number Trends */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">{dict.statistics.student_trend}</h2>
        {hasData(studentTrendData) ? (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={studentTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />
              {[...new Set(studentCountData.map((d: any) => d.country))].map((country: string, i: number) => (
                <Line key={country} type="monotone" dataKey={country} stroke={COLORS[i % COLORS.length]} strokeWidth={2} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-[400px] text-gray-400">{dict.common.no_data}</div>
        )}
      </div>

      {/* Two column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Popular Majors Distribution */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">{dict.statistics.popular_majors}</h2>
          {hasData(majorData) ? (
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={majorData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {majorData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[350px] text-gray-400">{dict.common.no_data}</div>
          )}
        </div>

        {/* Acceptance Rate Changes */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">{dict.statistics.acceptance_rate}</h2>
          {hasData(acceptanceData) ? (
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={acceptanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis domain={[0, 100]} tickFormatter={(v: number) => `${v}%`} />
                <Tooltip formatter={(v) => `${v}%`} />
                <Legend />
                {[...new Set(acceptanceRateData.map((d: any) => d.country))].map((country: string, i: number) => (
                  <Line key={country} type="monotone" dataKey={country} stroke={COLORS[i % COLORS.length]} strokeWidth={2} />
                ))}
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[350px] text-gray-400">{dict.common.no_data}</div>
          )}
        </div>
      </div>

      {/* Tuition Comparison */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">{dict.statistics.tuition_comparison}</h2>
        {hasData(tuitionComparison) ? (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={tuitionComparison} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} />
              <YAxis dataKey="university" type="category" width={150} />
              <Tooltip formatter={(v) => `$${Number(v).toLocaleString()}`} />
              <Legend />
              {Object.keys(tuitionComparison[0] || {})
                .filter((k) => k !== 'university' && k !== 'country')
                .map((key, i) => (
                  <Bar key={key} dataKey={key} fill={COLORS[i % COLORS.length]} />
                ))}
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-[400px] text-gray-400">{dict.common.no_data}</div>
        )}
      </div>

      {/* Scholarship Coverage */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">{dict.statistics.scholarship_coverage}</h2>
        {hasData(scholarshipData) ? (
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={scholarshipData.map((d: any) => ({
              country: d.country,
              rate: d.data?.rate || 0,
            }))}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="country" />
              <YAxis domain={[0, 100]} tickFormatter={(v: number) => `${v}%`} />
              <Tooltip formatter={(v) => `${v}%`} />
              <Bar dataKey="rate" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-[350px] text-gray-400">{dict.common.no_data}</div>
        )}
      </div>
    </div>
  )
}