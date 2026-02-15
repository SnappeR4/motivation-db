# 1. Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"123456"}'

# 2. Login (copy the token)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456"}'

# Set your token (replace with actual token)
export TOKEN="your_token_here"

# 3. Dashboard
curl -X GET http://localhost:5000/api/dashboard/today \
  -H "Authorization: Bearer $TOKEN"

# 4. Create Task
curl -X POST http://localhost:5000/api/tasks \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Task","priority":1,"energy":"medium","task_date":"2026-02-15"}'

# 5. Get Tasks
curl -X GET http://localhost:5000/api/tasks/today \
  -H "Authorization: Bearer $TOKEN"

# 6. Important Line
curl -X GET http://localhost:5000/api/important-lines/today \
  -H "Authorization: Bearer $TOKEN"

# 7. Create Reflection
curl -X POST http://localhost:5000/api/reflections \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"went_well":"Testing","distraction":"None","improvement":"None"}'

# 8. Get Streaks
curl -X GET http://localhost:5000/api/streaks \
  -H "Authorization: Bearer $TOKEN"