import "./Dashboard.css"; 
import { useEffect, useState } from "react";
import axios from "axios";
import DailyOverview from "../components/widgets/DailyOverview";
import TodaysHabits from "../components/widgets/TodaysHabits";
import AnalyticsWidget from "../components/widgets/AnalyticsWidget";

import AddHabitModal from "../components/widgets/AddHabitModal";
import CalendarWidget from "../components/widgets/CalendarWidget";
import AchievementsWidget from "../components/widgets/AchievementsWidget";
import DeleteConfirmModal from "../components/widgets/DeleteConfirmModal";

export default function Dashboard() {
  const [habits, setHabits] = useState([]);
  const [greeting, setGreeting] = useState("");
  const [userName, setUserName] = useState(localStorage.getItem("userName") || "Friend");
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal state
  const [deleteModalItem, setDeleteModalItem] = useState(null); 

  const [selectedDate, setSelectedDate] = useState(new Date().toLocaleDateString('en-CA'));
  // Filter habits for the list based on selected date
  const filteredHabits = habits.map(h => ({
    ...h,
    completed: h.completedDays?.includes(selectedDate)
  }));

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");

    axios.get("http://localhost:3000/habits")
      .then(res => setHabits(res.data));

    const handleNameChange = () => {
      setUserName(localStorage.getItem("userName") || "Friend");
    };

    window.addEventListener("userNameUpdated", handleNameChange);

    return () => {
      window.removeEventListener("userNameUpdated", handleNameChange);
    };
  }, []);

    const handleComplete = async (id) => {
        try {
            const res = await axios.patch(`http://localhost:3000/habits/${id}/done`);
            
            setHabits(prevHabits => 
            prevHabits.map(h => {
                // We check both _id and id just to be safe
                const habitId = h._id || h.id;
                return habitId === id ? { ...h, ...res.data } : h;
            })
            );
        } catch (err) {
            console.error("Axios Error:", err);
        }
    };

    // Function to add new habit to the UI immediately
    const handleHabitAdded = (newHabit) => {
        setHabits([...habits, newHabit]);
    };

    const triggerDeleteConfirm = (id, name) => {
      setDeleteModalItem({ id, name });
    };

  const handleFinalDelete = async () => {
    if (!deleteModalItem) return;
    
    try {
      await axios.delete(`http://localhost:3000/habits/${deleteModalItem.id}`);
      setHabits((prev) => prev.filter((h) => (h._id !== deleteModalItem.id && h.id !== deleteModalItem.id)));
      setDeleteModalItem(null); // Close modal
    } catch (err) {
      console.error(err);
      setDeleteModalItem(null);
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>{greeting}, {userName} </h1>
        <p>You’re building momentum. There are {habits.length} habits on your plan today.</p>
      </header>

      <div className="dashboard-grid">
        {/* Main Column */}
        <section className="main-column">
          <DailyOverview habits={habits} />
          <TodaysHabits 
            habits={filteredHabits} 
            onComplete={handleComplete} 
            onDelete={triggerDeleteConfirm}
            onOpenModal={() => setIsModalOpen(true)} 
          />

          <DeleteConfirmModal 
            isOpen={!!deleteModalItem}
            habitName={deleteModalItem?.name}
            onClose={() => setDeleteModalItem(null)}
            onConfirm={handleFinalDelete}
          />
      
          <AddHabitModal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
            onHabitAdded={handleHabitAdded}
          />
          <AnalyticsWidget habits={habits} />
        </section>

        {/* Sidebar Column */}
        <aside className="sidebar-column">
          <CalendarWidget 
            habits={habits} 
            onDateSelect={(date) => setSelectedDate(date)} 
          />
          
          {/* <RemindersWidget /> */}
          <AchievementsWidget /> 
        </aside>
      </div>
    </div>
  );
}

