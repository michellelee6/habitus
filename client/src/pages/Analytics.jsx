import { useState, useEffect } from "react";
import axios from "axios";
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  CartesianGrid, BarChart, Bar, Cell 
} from "recharts";
import "./Analytics.css";

export default function Analytics() {
  const [habits, setHabits] = useState([]);
  const [weeklyData, setWeeklyData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [stats, setStats] = useState({ streak: 0, rate: 0, total: 0 });
  const [comparison, setComparison] = useState({ diff: 0, isPositive: true });

  const getCategoryColor = (category) => {
    const colors = {
      health: "#A4ADED",
      wellness: "#FCA9C6",
      social: "#FFFDA1",
      productivity: "#97DE9E",
      lifestyle: "#FFD3A1",
    };
    return colors[category.toLowerCase()] || "#6366f1";
  };

  useEffect(() => {
    axios.get("http://localhost:3000/habits")
      .then(res => {
        setHabits(res.data);
        calculateAdvancedAnalytics(res.data);
      })
      .catch(err => console.error(err));
  }, []);

  const calculateAdvancedAnalytics = (data) => {
    const today = new Date();
    
    // 1. Weekly Activity Logic (Area Chart)
    const weekly = Array.from({ length: 7 }).map((_, i) => {
      const d = new Date();
      d.setDate(today.getDate() - (6 - i));
      const dateStr = d.toLocaleDateString('en-CA');
      const count = data.reduce((acc, h) => h.completedDays?.includes(dateStr) ? acc + 1 : acc, 0);
      return { 
        name: d.toLocaleDateString('en-US', { weekday: 'short' }), 
        completed: count 
      };
    });
    setWeeklyData(weekly);

    // 2. Category Breakdown Logic (Bar Chart)
    const counts = {};
    data.forEach(habit => {
      const cat = habit.category || "Lifestyle";
      const completions = habit.completedDays?.length || 0;
      counts[cat] = (counts[cat] || 0) + completions;
    });

    setCategoryData(Object.keys(counts).map(cat => ({
      name: cat,
      completions: counts[cat]
    })));

    // 3. Weekly Comparison Logic
    const getCountForRange = (daysAgoStart, daysAgoEnd) => {
      return data.reduce((acc, h) => {
        return acc + h.completedDays.filter(date => {
          const d = new Date(date);
          const diffDays = Math.ceil(Math.abs(today - d) / (1000 * 60 * 60 * 24));
          return diffDays >= daysAgoStart && diffDays <= daysAgoEnd;
        }).length;
      }, 0);
    };

    const currentWeekCount = getCountForRange(0, 7);
    const lastWeekCount = getCountForRange(8, 14);
    const percentage = lastWeekCount === 0 ? currentWeekCount * 100 : Math.round(((currentWeekCount - lastWeekCount) / lastWeekCount) * 100);
    
    setComparison({ diff: Math.abs(percentage), isPositive: percentage >= 0 });

    // 4. Global Stats
    const totalCompletions = data.reduce((acc, h) => acc + (h.completedDays?.length || 0), 0);
    const maxStreak = data.length > 0 ? Math.max(...data.map(h => h.streak || 0)) : 0;
    
    setStats({
      total: totalCompletions,
      streak: maxStreak,
      rate: data.length > 0 ? Math.round((totalCompletions / (data.length * 30)) * 100) : 0
    });
  };

  return (
    <div className="analytics-container">
      <header className="analytics-header">
        <h1>Performance Insights</h1>
        <p>A deep dive into your habit consistency.</p>
      </header>

      <div className="analytics-grid">
        <div className="kpi-card">
          <span className="kpi-label">Total Completions</span>
          <h2 className="kpi-value">{stats.total}</h2>
          <span className={`kpi-trend ${comparison.isPositive ? 'up' : 'down'}`}>
            {comparison.isPositive ? '↑' : '↓'} {comparison.diff}% 
            <span className="trend-context"> vs last week</span>
          </span>
        </div>
        
        <div className="kpi-card">
          <span className="kpi-label">Best Streak</span>
          <h2 className="kpi-value">
            {stats.streak} {stats.streak === 1 ? "Day" : "Days"}
          </h2>
        </div>

        <div className="kpi-card">
          <span className="kpi-label">Consistency Score</span>
          <h2 className="kpi-value">{stats.rate}%</h2>
          <div className="mini-progress-bg">
             <div className="mini-progress-fill" style={{width: `${stats.rate}%`}}></div>
          </div>
        </div>
      </div>

      <div className="charts-main-grid">
        <div className="chart-section">
          <h3>Weekly Activity Trend</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="colorComp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                <YAxis hide />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="completed" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorComp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-section">
          <h3>Category Breakdown</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData} layout="vertical" margin={{ left: 20 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#4b5563', fontSize: 12, fontWeight: 600}} width={100} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="completions" radius={[0, 10, 10, 0]} barSize={20}>
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getCategoryColor(entry.name)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}