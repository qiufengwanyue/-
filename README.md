# 共享课程（Shared Courses）

一个课程共享平台：用户可以发布/搜索课程、查看课程详情与评论、维护个人课表与日/周计划。

## 技术栈

| 部分 | 技术 |
| --- | --- |
| 前端 `frontend/` | Vue 2.6 + Vue Router 3 + Element UI + Axios（Vue CLI 5 构建） |
| 后端 `backend/` | Spring Boot 3.2.3 + MyBatis + MySQL，Java 21 |
| 数据库 `database/` | MySQL，建表脚本 `sharecourse.sql`（7 张表：course、user、timetable、dayplan、weekplan、talk、time） |

## 目录结构

```
.
├── frontend/          # Vue 前端
│   └── src/
│       ├── api/       # 接口层（course/user/talk/time/plan），页面只调这里
│       ├── components/
│       ├── router/
│       ├── utils/     # request.js：Axios 实例，baseURL 读环境变量
│       └── views/     # 页面
├── backend/           # Spring Boot 后端
│   ├── files/         # 上传文件目录（默认头像 img.png 在这里）
│   └── src/main/java/com/example/sharecoursebehind/
│       ├── controller/  service/  mapper/  entity/  common/  exception/
└── database/
    └── sharecourse.sql
```

## 本地运行

### 1. 数据库

```sql
CREATE DATABASE sharecourse DEFAULT CHARACTER SET utf8mb4;
```
然后导入 `database/sharecourse.sql`。

### 2. 后端

需要 JDK 21 和 Maven。配置全部走环境变量（见根目录 `.env.example`），不要把真实密码写进代码：

```bash
cd backend
export DB_USERNAME=root
export DB_PASSWORD=你的数据库密码
# 可选：export DB_URL='jdbc:mysql://localhost:3306/sharecourse?...'
# 可选：export SERVER_PORT=8080 APP_IP=localhost
mvn spring-boot:run
```

> ⚠️ 安全提醒：旧版本曾把数据库密码明文提交到公开仓库，**该密码视为已泄露，请立即更换数据库密码**，新密码只通过环境变量传入。

### 3. 前端

需要 Node.js（建议 18+）。

```bash
cd frontend
cp .env.example .env.local   # 后端不在 localhost:8080 时改 VUE_APP_API_BASE_URL
npm install
npm run serve                # 开发服务器，端口 1000（见 vue.config.js）
npm run build                # 生产构建到 dist/
```

## 环境变量一览

| 变量 | 用在哪 | 默认值 |
| --- | --- | --- |
| `DB_URL` | 后端 | `jdbc:mysql://localhost:3306/sharecourse?...` |
| `DB_USERNAME` | 后端 | `root` |
| `DB_PASSWORD` | 后端 | （无，必须自己设置） |
| `SERVER_PORT` | 后端 | `8080` |
| `APP_IP` | 后端，拼文件下载 URL 用 | `localhost` |
| `VUE_APP_API_BASE_URL` | 前端，接口与文件上传地址 | `http://localhost:8080` |
