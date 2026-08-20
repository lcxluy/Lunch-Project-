const TABS = [
  { key: 'visited', label: 'Visited', icon: '🍽️' },
  { key: 'saved', label: 'Saved', icon: '💗' },
  { key: 'potato', label: 'Potato', icon: '🥔' },
  {key: 'top', label: 'Top Rated', icon: '🏆'}
]

export default function Tabs({ activeTab, onChange }) {
  return (
    <nav className="tabs">
      {TABS.map((tab) => (
        <button
          key={tab.key}
          className={`tab ${activeTab === tab.key ? 'tab-active' : ''}`}
          onClick={() => onChange(tab.key)}
        >
          <span>{tab.icon}</span>
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  )
}
