# Практическая работа — Amazon Cognito

## 1. Цель работы

Создать React-приложение с регистрацией и авторизацией пользователей через Amazon Cognito, а также настроить получение временных AWS credentials.

## 2. Необходимые инструменты

- AWS Account
- Amazon Cognito
- AWS IAM
- Node.js и npm
- React и TypeScript
- Visual Studio Code

**Регион AWS:** `eu-central-1` (Frankfurt).

## 3. Создание User Pool

1. Открыть AWS Console.
2. Перейти в Amazon Cognito.
3. Выбрать User Pools и создать новый User Pool.
4. Настроить вход по электронной почте и паролю.
5. Включить подтверждение электронной почты.
6. Создать App Client без Client Secret.
7. Настроить Cognito Managed Login.
8. Указать Callback URL и Sign-out URL: `http://localhost:5173/`.

## 4. Создание React-приложения

Создать проект с помощью Vite:

```bash
npm create vite@latest ind-cognito-app -- --template react-ts
cd ind-cognito-app
npm install
```

Установить необходимые библиотеки:

```bash
npm install oidc-client-ts react-oidc-context
npm install @aws-sdk/client-cognito-identity @aws-sdk/credential-providers
```

Настроить `AuthProvider` в файле `src/main.tsx`, указав Cognito Authority, Client ID и Redirect URI.

В файле `src/App.tsx` реализовать:
- Вход и регистрацию через Cognito.
- Отображение информации об авторизованном пользователе.
- Выход из аккаунта.
- Получение временных AWS credentials.

## 5. Создание Identity Pool

1. В Amazon Cognito открыть Identity Pools.
2. Создать Identity Pool с названием `ind-cognito-identity`.
3. Подключить созданный User Pool.
4. Указать соответствующий App Client ID.
5. Отключить гостевой доступ.
6. Включить доступ для авторизованных пользователей.

## 6. Настройка IAM Role

Создать или настроить роль `ind-cognito-authenticated-role`.

В Trust Policy указать:
- Federated provider: `cognito-identity.amazonaws.com`.
- Action: `sts:AssumeRoleWithWebIdentity`.
- `aud` — ID созданного Identity Pool.
- `amr` — `authenticated`.

Роль используется Identity Pool для предоставления временных AWS credentials.

## 7. Запуск и тестирование

Запустить приложение:

```bash
npm run dev
```

Открыть в браузере:

```text
http://localhost:5173/
```

Выполнить проверки:

1. Зарегистрировать нового пользователя.
2. Подтвердить электронную почту.
3. Войти в приложение.
4. Проверить отображение статуса Authenticated.
5. Выполнить выход из аккаунта.
6. Проверить вход с неправильным паролем.
7. Открыть приложение без авторизации.
8. Войти снова и нажать Get AWS Temporary Credentials.

Ожидаемый результат: приложение успешно авторизует пользователя и получает временные AWS credentials через Identity Pool.

## 8. Удаление ресурсов

После завершения работы:

1. Удалить Cognito Identity Pool.
2. Удалить Cognito User Pool.
3. Удалить созданную IAM Role, если она больше не используется.
4. Проверить AWS Billing на наличие расходов.

## 9. Результат

В результате была создана система авторизации пользователей на основе Amazon Cognito. Реализованы регистрация, вход, выход из аккаунта и получение временных AWS credentials с использованием Identity Pool и IAM Role.
