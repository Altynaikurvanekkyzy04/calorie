import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';

const API_URL = 'https://6916fac1a7a34288a27f1c00.mockapi.io/calories';

function HomePage() {
  const navigate = useNavigate();
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [dailyGoal, setDailyGoal] = useState(2000);
  const [meals, setMeals] = useState([]);
  const [showGoalModal, setShowGoalModal] = useState(false);

  useEffect(() => {
    loadMeals();
    loadGoal();
  }, [date]);

 const loadMeals = async () => {
  try {
    const response = await axios.get(API_URL);
    const filteredMeals = response.data.filter(
      item => item.mealType && item.date === date
    );
    setMeals(filteredMeals);
  } catch (error) {
    console.error('Error loading meals:', error);
  }
};


  const loadGoal = async () => {
  try {
    const response = await axios.get(API_URL);
    const goalObj = response.data.find(item => item.dailyGoal);
    if (goalObj) setDailyGoal(goalObj.dailyGoal);
  } catch (error) {
    console.error('Error loading goal:', error);
  }
};

  const saveGoal = async () => {
  try {
    const response = await axios.get(API_URL);
    const goalObj = response.data.find(item => item.dailyGoal);

    if (goalObj) {
      await axios.put(`${API_URL}/${goalObj.id}`, { dailyGoal });
    } else {
      await axios.post(API_URL, { dailyGoal });
    }
    setShowGoalModal(false);
  } catch (error) {
    console.error('Error saving goal:', error);
  }
};


  const deleteMeal = async (mealId) => {
  try {
    await axios.delete(`${API_URL}/${mealId}`);
    loadMeals(); 
  } catch (error) {
    console.error('Error deleting meal:', error);
  }
};


  const totalCalories = meals.reduce((sum, meal) => sum + Number(meal.calories), 0);
  const totalProtein = meals.reduce((sum, meal) => sum + Number(meal.protein), 0);
  const totalFats = meals.reduce((sum, meal) => sum + Number(meal.fats), 0);
  const totalCarbs = meals.reduce((sum, meal) => sum + Number(meal.carbs), 0);
  const remainingCalories = dailyGoal - totalCalories;
  const progress = (totalCalories / dailyGoal) * 100;

  const mealsByType = {
    'Завтрак': meals.filter(m => m.mealType === 'breakfast'),
    'Обед': meals.filter(m => m.mealType === 'lunch'),
    'Ужин': meals.filter(m => m.mealType === 'dinner'),
    'Перекус': meals.filter(m => m.mealType === 'snack')
  };

  const mealTypeCalories = {
    'Завтрак': mealsByType['Завтрак'].reduce((sum, m) => sum + Number(m.calories), 0),
    'Обед': mealsByType['Обед'].reduce((sum, m) => sum + Number(m.calories), 0),
    'Ужин': mealsByType['Ужин'].reduce((sum, m) => sum + Number(m.calories), 0),
    'Перекус': mealsByType['Перекус'].reduce((sum, m) => sum + Number(m.calories), 0)
  };

  const mealTypeEmoji = {
    'Завтрак': '🌅',
    'Обед': '🍽️',
    'Ужин': '🌙',
    'Перекус': '🍎'
  };

  return (
    <div className="bg-light min-vh-100">
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="h3 mb-1">🍏 Счётчик калорий</h1>
            <p className="text-muted small mb-0">Следите за питанием и достигайте целей</p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/statistics')}
          >
            📊 Статистика
          </button>
        </div>

        <div className="row mb-4">
          <div className="col-auto">
            <input
              type="date"
              className="form-control"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="col-auto">
            <button className="btn btn-outline-secondary">Сегодня</button>
          </div>
        </div>

        <div className="card mb-4" style={{ background: 'linear-gradient(135deg, #5cb85c 0%, #4cae4c 100%)' }}>
          <div className="card-body text-white">
            <div className="d-flex justify-content-between align-items-start mb-3">
              <div>
                <small className="d-block mb-2">Дневная цель</small>
                <h2 className="mb-0">{totalCalories} / {dailyGoal} ккал</h2>
              </div>
              <button
                className="btn btn-light btn-sm rounded-circle"
                style={{ width: '40px', height: '40px' }}
                onClick={() => setShowGoalModal(true)}
              >
                ⚙️
              </button>
            </div>
            <div className="progress mb-2" style={{ height: '8px', backgroundColor: 'rgba(255,255,255,0.3)' }}>
              <div
                className="progress-bar bg-white"
                style={{ width: `${Math.min(progress, 100)}%` }}
              ></div>
            </div>
            <small>Осталось: {remainingCalories} ккал</small>
          </div>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-4">
            <div className="card bg-light border-0 text-center py-3">
              <div className="text-muted small">Белки</div>
              <div className="h5 text-primary mb-0">{totalProtein.toFixed(1)} г</div>
            </div>
          </div>
          <div className="col-4">
            <div className="card bg-light border-0 text-center py-3">
              <div className="text-muted small">Жиры</div>
              <div className="h5 text-warning mb-0">{totalFats.toFixed(1)} г</div>
            </div>
          </div>
          <div className="col-4">
            <div className="card bg-light border-0 text-center py-3">
              <div className="text-muted small">Углеводы</div>
              <div className="h5 text-danger mb-0">{totalCarbs.toFixed(1)} г</div>
            </div>
          </div>
        </div>

        {['Завтрак', 'Обед', 'Ужин', 'Перекус'].map(mealType => (
          <div key={mealType} className="card mb-3">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <span className="me-2">{mealTypeEmoji[mealType]}</span>
                  <strong>{mealType}</strong>
                  {mealTypeCalories[mealType] > 0 && (
                    <span className="text-muted ms-2">({mealTypeCalories[mealType]} ккал)</span>
                  )}
                </div>
                <button
                  className="btn btn-sm btn-success"
                  onClick={() => navigate(`/add-meal?type=${mealType.toLowerCase()}&date=${date}`)}
                >
                  +
                </button>
              </div>

              {mealsByType[mealType].length === 0 ? (
                <div className="text-center text-muted py-3">
                  <small>Записей нет</small>
                </div>
              ) : (
                <div>
                  {mealsByType[mealType].map(meal => (
                    <div key={meal.id} className="d-flex justify-content-between align-items-center border-top pt-2 mt-2">
                      <div>
                        <div>{meal.name}</div>
                        <small className="text-muted">
                          {meal.portion}г • Б: {meal.protein}г Ж: {meal.fats}г У: {meal.carbs}г
                        </small>
                      </div>
                      <div className="d-flex align-items-center">
                        <strong className="me-3">{meal.calories} ккал</strong>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => deleteMeal(meal.id)}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {showGoalModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Дневная цель</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowGoalModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <label className="form-label">Калории в день</label>
                <input
                  type="number"
                  className="form-control mb-3"
                  value={dailyGoal}
                  onChange={(e) => setDailyGoal(Number(e.target.value))}
                />
                <div className="text-primary small">
                  <strong>Рекомендации:</strong>
                  <ul className="mt-2">
                    <li>Женщины: 1800-2000 ккал</li>
                    <li>Мужчины: 2200-2500 ккал</li>
                    <li>Для похудения: -300-500 ккал</li>
                    <li>Для набора массы: +300-500 ккал</li>
                  </ul>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-success w-100"
                  onClick={saveGoal}
                >
                  Сохранить
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HomePage;
