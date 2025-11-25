import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';

const API_URL = 'https://6916fac1a7a34288a27f1c00.mockapi.io/calories';

const mealTypeNames = {
  breakfast: 'Завтрак',
  lunch: 'Обед',
  dinner: 'Ужин',
  snack: 'Перекус'
};

const mealTypeEmoji = {
  breakfast: '🌅',
  lunch: '🍽️',
  dinner: '🌙',
  snack: '🍎'
};


const foodDatabase = [
  { name: 'Йогурт натуральный', category: 'Молочное', calories: 66, protein: 5.0, fats: 3.2, carbs: 3.5 },
  { name: 'Сыр твёрдый', category: 'Молочное', calories: 360, protein: 26.0, fats: 27.0, carbs: 0.0 },
  { name: 'Яйцо куриное', category: 'Яйца', calories: 157, protein: 12.7, fats: 11.5, carbs: 0.7 },
  { name: 'Куриная грудка', category: 'Мясо', calories: 165, protein: 31.0, fats: 3.6, carbs: 0.0 },
  { name: 'Рис белый', category: 'Крупы', calories: 130, protein: 2.7, fats: 0.3, carbs: 28.0 },
  { name: 'Гречка', category: 'Крупы', calories: 343, protein: 12.6, fats: 3.3, carbs: 62.0 },
  { name: 'Овсянка', category: 'Крупы', calories: 389, protein: 16.9, fats: 6.9, carbs: 66.3 },
  { name: 'Банан', category: 'Фрукты', calories: 89, protein: 1.1, fats: 0.3, carbs: 23.0 },
  { name: 'Яблоко', category: 'Фрукты', calories: 52, protein: 0.3, fats: 0.2, carbs: 14.0 },
  { name: 'Апельсин', category: 'Фрукты', calories: 47, protein: 0.9, fats: 0.1, carbs: 12.0 },
  { name: 'Помидор', category: 'Овощи', calories: 18, protein: 0.9, fats: 0.2, carbs: 3.9 },
  { name: 'Огурец', category: 'Овощи', calories: 15, protein: 0.8, fats: 0.1, carbs: 3.6 },
  { name: 'Картофель', category: 'Овощи', calories: 77, protein: 2.0, fats: 0.1, carbs: 17.0 },
  { name: 'Хлеб белый', category: 'Выпечка', calories: 265, protein: 8.1, fats: 3.2, carbs: 48.8 },
  { name: 'Хлеб чёрный', category: 'Выпечка', calories: 250, protein: 6.6, fats: 1.2, carbs: 48.5 },
  { name: 'Молоко 2.5%', category: 'Молочное', calories: 52, protein: 2.8, fats: 2.5, carbs: 4.7 },
  { name: 'Творог 9%', category: 'Молочное', calories: 159, protein: 16.7, fats: 9.0, carbs: 2.0 },
  { name: 'Кефир 2.5%', category: 'Молочное', calories: 51, protein: 2.9, fats: 2.5, carbs: 3.9 },
  { name: 'Говядина', category: 'Мясо', calories: 250, protein: 26.0, fats: 16.0, carbs: 0.0 },
  { name: 'Свинина', category: 'Мясо', calories: 357, protein: 16.0, fats: 33.0, carbs: 0.0 },
  { name: 'Лосось', category: 'Рыба', calories: 208, protein: 20.0, fats: 13.6, carbs: 0.0 },
  { name: 'Тунец', category: 'Рыба', calories: 130, protein: 29.0, fats: 1.0, carbs: 0.0 },
];

function AddMealPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const date = searchParams.get('date') || new Date().toISOString().split('T')[0];

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFood, setSelectedFood] = useState(null);
  const [name, setName] = useState('');
  const [portion, setPortion] = useState(100);
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState(0);
  const [fats, setFats] = useState(0);
  const [carbs, setCarbs] = useState(0);

const mealTypeMap = {
  завтрак: 'breakfast',
  обед: 'lunch',
  ужин: 'dinner',
  перекус: 'snack',
  breakfast: 'breakfast',
  lunch: 'lunch',
  dinner: 'dinner',
  snack: 'snack'
};

const mealTypeRaw = searchParams.get('type') || 'breakfast';
const mealType = mealTypeMap[mealTypeRaw] || 'breakfast';


  const filteredFoods = foodDatabase.filter(food =>
    food.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectFood = (food) => {
    setSelectedFood(food);
    setName(food.name);
    setPortion(100);
    setCalories(food.calories);
    setProtein(food.protein);
    setFats(food.fats);
    setCarbs(food.carbs);
  };

  const handlePortionChange = (newPortion) => {
    setPortion(newPortion);
    if (selectedFood) {
      const multiplier = newPortion / 100;
      setCalories(Math.round(selectedFood.calories * multiplier));
      setProtein((selectedFood.protein * multiplier).toFixed(1));
      setFats((selectedFood.fats * multiplier).toFixed(1));
      setCarbs((selectedFood.carbs * multiplier).toFixed(1));
    }
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await axios.post(API_URL, {
      name,
      portion: Number(portion),
      calories: Number(calories),
      protein: Number(protein),
      fats: Number(fats),
      carbs: Number(carbs),
      mealType,
      date,
      createdAt: new Date().toISOString()
    });

    navigate('/');
  } catch (error) {
    console.error('Error adding meal:', error);
  }
};




  return (
    <div className="bg-light min-vh-100">
      <div className="container py-4">
        <div className="card">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h5 className="mb-0">
              {mealTypeEmoji[mealType]} Добавить {mealTypeNames[mealType].toLowerCase()}
            </h5>
            <button
              className="btn-close"
              onClick={() => navigate('/')}
            ></button>
          </div>
          <div className="card-body">
            <div className="mb-4">
              <label className="form-label">Поиск в базе продуктов</label>
              <input
                type="text"
                className="form-control"
                placeholder="🔍 Введите название продукта"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              {searchQuery && (
                <div className="list-group mt-2" style={{ maxHeight: '200px', overflowY: 'auto' }}>
                  {filteredFoods.slice(0, 5).map((food, index) => (
                    <button
                      key={index}
                      className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                      onClick={() => selectFood(food)}
                    >
                      <div>
                        <div>{food.name}</div>
                        <small className="text-muted">{food.category}</small>
                      </div>
                      <span className="badge bg-success">{food.calories} ккал</span>
                    </button>
                  ))}
                  {filteredFoods.length === 0 && (
                    <div className="list-group-item text-muted text-center">
                      Ничего не найдено
                    </div>
                  )}
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">
                  Название продукта <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Введите название"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="row mb-3">
                <div className="col-6">
                  <label className="form-label">Порция (грамм)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={portion}
                    onChange={(e) => handlePortionChange(Number(e.target.value))}
                    required
                  />
                </div>
                <div className="col-6">
                  <label className="form-label">
                    Калории <span className="text-danger">*</span>
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    value={calories}
                    onChange={(e) => setCalories(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-4">
                  <label className="form-label">Белки (г)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="form-control"
                    value={protein}
                    onChange={(e) => setProtein(e.target.value)}
                  />
                </div>
                <div className="col-4">
                  <label className="form-label">Жиры (г)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="form-control"
                    value={fats}
                    onChange={(e) => setFats(e.target.value)}
                  />
                </div>
                <div className="col-4">
                  <label className="form-label">Углеводы (г)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="form-control"
                    value={carbs}
                    onChange={(e) => setCarbs(e.target.value)}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-success w-100 py-2"
              >
                Добавить приём пищи
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddMealPage;
