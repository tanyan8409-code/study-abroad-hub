'use client'

import { useState, useEffect } from 'react'
import { supabaseAdmin } from '@/lib/supabase'

type Tab = 'universities' | 'news' | 'statistics'

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>('universities')
  const [universities, setUniversities] = useState<any[]>([])
  const [newsList, setNewsList] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [activeTab])

  const fetchData = async () => {
    setLoading(true)
    if (!supabaseAdmin) {
      setLoading(false)
      return
    }
    if (activeTab === 'universities') {
      const { data } = await supabaseAdmin.from('universities').select('*').order('qs_rank', { nullsFirst: false })
      setUniversities(data || [])
    } else if (activeTab === 'news') {
      const { data } = await supabaseAdmin.from('news').select('*').order('published_at', { ascending: false })
      setNewsList(data || [])
    }
    setLoading(false)
  }

  const handleDeleteUniversity = async (id: string) => {
    if (!supabaseAdmin || !confirm('Are you sure you want to delete this university?')) return
    await supabaseAdmin.from('universities').delete().eq('id', id)
    setUniversities(universities.filter((u) => u.id !== id))
  }

  const handleDeleteNews = async (id: string) => {
    if (!supabaseAdmin || !confirm('Are you sure you want to delete this news item?')) return
    await supabaseAdmin.from('news').delete().eq('id', id)
    setNewsList(newsList.filter((n) => n.id !== id))
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: 'universities', label: 'Universities' },
    { key: 'news', label: 'News' },
    { key: 'statistics', label: 'Statistics' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
          <a href="/" className="text-sm text-blue-600 hover:underline">Back to Site</a>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                activeTab === tab.key
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-400">Loading...</div>
        ) : (
          <>
            {activeTab === 'universities' && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold">University Management</h2>
                  <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
                    + Add University
                  </button>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Country</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">QS Rank</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {universities.map((uni) => (
                        <tr key={uni.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm font-medium text-gray-900">{uni.name_en}</td>
                          <td className="px-4 py-3 text-sm text-gray-600">{uni.country}</td>
                          <td className="px-4 py-3 text-sm text-gray-600">{uni.category}</td>
                          <td className="px-4 py-3 text-sm text-gray-600">{uni.qs_rank || '-'}</td>
                          <td className="px-4 py-3 text-sm">
                            <button
                              onClick={() => handleDeleteUniversity(uni.id)}
                              className="text-red-600 hover:underline"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {universities.length === 0 && (
                    <div className="text-center py-12 text-gray-400">No universities found</div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'news' && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold">News Management</h2>
                  <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
                    + Add News
                  </button>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Country</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {newsList.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm font-medium text-gray-900">{item.title_en}</td>
                          <td className="px-4 py-3 text-sm text-gray-600">{item.country}</td>
                          <td className="px-4 py-3 text-sm text-gray-600">{item.category}</td>
                          <td className="px-4 py-3 text-sm text-gray-600">
                            {new Date(item.published_at).toLocaleDateString()}
                          </td>
                          <td className="px-4 py-3 text-sm">
                            <button
                              onClick={() => handleDeleteNews(item.id)}
                              className="text-red-600 hover:underline"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {newsList.length === 0 && (
                    <div className="text-center py-12 text-gray-400">No news items found</div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'statistics' && (
              <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-400">
                Statistics management - Coming soon
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}