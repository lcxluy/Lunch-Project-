const NAV_ITEMS = [
  { key: 'home', icon: '🏠', color: '#3ec95f' },
  { key: 'search', icon: '🔍', color: '#555' },
  { key: 'profile', icon: '👤', color: '#3aa0e8' },
]

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {NAV_ITEMS.map((item) => (
        <span
          key={item.key}
          className="bottom-nav-icon"
          style={{ borderColor: item.color }}
        >
          {item.icon}
        </span>
      ))}
    </nav>
  )
}
