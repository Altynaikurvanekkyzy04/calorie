import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';

const API_URL = 'https://6916fac1a7a34288a27f1c00.mockapi.io/calories';

function StatisticsPage() {
  const navigate = useNavigate();
  const [meals, setMeals] = useState([]);
  const [dailyGoal, setDailyGoal] = useState(2000);

  useEffect(() => {
    loadData();
  }, []);

const loadData = async () => {
  try {
    const response = await axios.get(API_URL);
    const allMeals = Array.isArray(response.data) ? response.data : [];
    setMeals(allMeals);
    const goalObj = allMeals.find(m => m.dailyGoal !== undefined);
    if (goalObj) setDailyGoal(goalObj.dailyGoal);
  } catch (error) {
    console.error('Error loading data:', error);
    setMeals([]);
  }
};


  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push(date.toISOString().split('T')[0]);
    }
    return days;
  };

  const last7Days = getLast7Days();
  const last7DaysData = last7Days.map(date => {
    const dayMeals = meals.filter(m => m.date === date);
    const totalCalories = dayMeals.reduce((sum, m) => sum + Number(m.calories), 0);
    return { date, calories: totalCalories };
  });

  const averageCalories = Math.round(
    last7DaysData.reduce((sum, d) => sum + d.calories, 0) / 7
  );

  const totalMeals = meals.length;
  const totalCalories = meals.reduce((sum, m) => sum + Number(m.calories), 0);

  const foodFrequency = {};
  meals.forEach(meal => {
    foodFrequency[meal.name] = (foodFrequency[meal.name] || 0) + 1;
  });

  const popularFoods = Object.entries(foodFrequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const days = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
    const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`;
  };

  const isToday = (dateStr) => {
    const today = new Date().toISOString().split('T')[0];
    return dateStr === today;
  };

  return (
    <div className="bg-light min-vh-100">
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="h3 mb-0">📊 Статистика</h1>
          <button
            className="btn btn-outline-secondary"
            onClick={() => navigate('/')}
          >
            Назад
          </button>
        </div>

        <div className="card mb-3" style={{ backgroundColor: '#d4edda' }}>
          <div className="card-body">
            <small className="text-success d-block mb-1">💧 Средние калории/день</small>
            <h3 className="mb-0">{averageCalories}</h3>
            <small className="text-muted">За последние 7 дней</small>
          </div>
        </div>

        <div className="card mb-3" style={{ backgroundColor: '#d1ecf1' }}>
          <div className="card-body">
            <small className="text-info d-block mb-1">📊 Всего приёмов пищи</small>
            <h3 className="mb-0">{totalMeals}</h3>
            <small className="text-muted">За всё время</small>
          </div>
        </div>

        <div className="card mb-4" style={{ backgroundColor: '#e2d8f2' }}>
          <div className="card-body">
            <small className="text-purple d-block mb-1">🔥 Всего калорий</small>
            <h3 className="mb-0">{totalCalories}</h3>
            <small className="text-muted">За всё время</small>
          </div>
        </div>

        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title mb-4">Калории за неделю</h5>
            {last7DaysData.map((day, index) => {
              const percentage = dailyGoal > 0 ? (day.calories / dailyGoal) * 100 : 0;
              const isOverGoal = day.calories > dailyGoal;
              return (
                <div key={index} className="mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <small>
                      {formatDate(day.date)}
                      {isToday(day.date) && (
                        <span className="badge bg-success ms-2">Сегодня</span>
                      )}
                    </small>
                    <small className="fw-bold">{day.calories} ккал</small>
                  </div>
                  <div className="progress" style={{ height: '24px' }}>
                    <div
                      className={`progress-bar ${isOverGoal ? 'bg-danger' : 'bg-success'}`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
            <div className="mt-3 d-flex justify-content-center gap-4">
              <small>
                <span className="badge bg-success me-1">■</span> В пределах нормы
              </small>
              <small>
                <span className="badge bg-danger me-1">■</span> Превышение
              </small>
            </div>
          </div>
        </div>

        {popularFoods.length > 0 && (
          <div className="card">
            <div className="card-body">
              <h5 className="card-title mb-4 text-primary">Популярные продукты</h5>
              {popularFoods.map(([food, count], index) => (
                <div
                  key={index}
                  className="d-flex justify-content-between align-items-center py-2 border-bottom"
                >
                  <span>{food}</span>
                  <span className="badge bg-primary">{count}x</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default StatisticsPage;
