# IndividualCloud
# Индивидуальная работа — Amazon Cognito

## 1. Информация о студенте

- **ФИО:** Andrei Boico
- **Группа:** IA-2403ru
- **Вариант:** A
- **Сервис:** Amazon Cognito

## 2. Обзор сервиса Amazon Cognito

Amazon Cognito — сервис AWS для регистрации, аутентификации и управления пользователями приложений.

Основные компоненты:

- **User Pool** — регистрация и авторизация пользователей.
- **Identity Pool** — получение временных AWS credentials.
- **IAM Role** — управление разрешениями пользователей.

### Архитектура

```mermaid
flowchart TD
    A[Пользователь] --> B[React Application]
    B --> C[Amazon Cognito User Pool]
    C --> D[JWT Token]
    D --> E[Amazon Cognito Identity Pool]
    E --> F[IAM Role]
    F --> G[Temporary AWS Credentials]
```

### Основные термины

- **Authentication** — проверка личности пользователя.
- **Authorization** — определение разрешённых действий.
- **JWT** — токен авторизации.
- **Identity Pool** — получение временных AWS credentials.
- **IAM Role** — роль с разрешениями AWS.

### Стоимость

Стоимость Amazon Cognito зависит от количества активных пользователей в месяц, выбранного тарифного плана и дополнительных функций, например SMS. При увеличении нагрузки расходы могут вырасти из-за количества активных пользователей и отправки SMS.

### Альтернативы

- Firebase Authentication
- Microsoft Entra External ID
- Auth0

### Источники

1. [Amazon Cognito Documentation](https://docs.aws.amazon.com/cognito/)
2. [Amazon Cognito User Pools](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools.html)
3. [Amazon Cognito Identity Pools](https://docs.aws.amazon.com/cognito/latest/developerguide/identity-pools.html)
4. [Amazon Cognito Pricing](https://aws.amazon.com/cognito/pricing/)

## 3. Практическая работа

В рамках практической работы создано React-приложение с использованием Amazon Cognito.

Реализовано:
- Регистрация и авторизация пользователей.
- Подтверждение электронной почты.
- Выход из аккаунта.
- Создание Identity Pool.
- Настройка IAM Role.
- Получение временных AWS credentials.

### Скриншоты результата
<img width="941" height="696" alt="Снимок экрана 2026-12-04 165800" src="https://github.com/user-attachments/assets/3106d5fd-0a60-4204-bae9-ba2d648cdd47" />


**Успешная авторизация**
<img width="726" height="843" alt="Снимок экрана 2026-12-04 170453" src="https://github.com/user-attachments/assets/300efa2a-7db8-4b3a-924a-c26794307dcd" />

**Identity Pool**
<img width="924" height="583" alt="Снимок экрана 2026-12-04 184222" src="https://github.com/user-attachments/assets/72c054e6-20b8-4a78-9516-624b5e31e6c8" />

**IAM Role**

<img width="920" height="849" alt="Снимок экрана 2026-12-04 184400" src="https://github.com/user-attachments/assets/f30490ee-c2aa-4f45-a174-01b97b758959" />

**Получение временных credentials**

<img width="714" height="735" alt="Снимок экрана 2026-12-04 182346" src="https://github.com/user-attachments/assets/b059410f-4113-4f12-a43d-368c0b57c44d" />

### Проверка «Что будет, если»

**Ввод неправильного пароля**
<img width="666" height="557" alt="Снимок экрана 2026-12-04 172620" src="https://github.com/user-attachments/assets/ad2170e0-745e-46ca-a90c-bfa6cbef991c" />


**Открытие приложения без авторизации**

<img width="609" height="507" alt="Снимок экрана 2026-12-04 184830" src="https://github.com/user-attachments/assets/aba1bf07-3ca1-40bd-b698-b08fdd670788" />


### Практическая инструкция

[Открыть hands_on.md](hands_on.md)


## 5. Контрольные вопросы

### 1. Какую задачу решает сервис и как её решали бы без него?

Amazon Cognito решает задачу регистрации, аутентификации и управления пользователями приложения. Без него пришлось бы самостоятельно создавать систему авторизации, хранить пароли и реализовывать проверку пользователей.

### 2. За что вы платили в практике и что станет самым дорогим при росте нагрузки?

В ходе практики были созданы и настроены ресурсы Amazon Cognito и IAM, но фактические расходы не подтверждались. При увеличении нагрузки основными затратами могут стать обслуживание активных пользователей и отправка SMS-сообщений.
