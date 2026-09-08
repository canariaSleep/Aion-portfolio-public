# Entity設計

| DB                | Entity           | Status |
| ----------------- | ---------------- | ------ |
| users             | User             | 未作成    |
| groups            | IdolGroup        | 未作成    |
| idol              | Idol             | 未作成    |
| goal              | Goal             | 未作成    |
| project           | Project          | 未作成    |
| task              | Task             | 未作成    |
| research          | Research         | 未作成    |
| favorite_activity | FavoriteActivity | 未作成    |
| audit_log         | AuditLog         | 未作成    |

---

## users | User

```text
UUID userId
String userName
LocalDateTime createdAt
LocalDateTime updatedAt
LocalDateTime deletedAt
```

---

## groups | IdolGroup

```text
UUID groupId
String groupName
LocalDateTime createdAt
LocalDateTime updatedAt
LocalDateTime deletedAt
```

---

## idol | Idol

```text
UUID idolId
String idolName
IdolGroup group
LocalDateTime createdAt
LocalDateTime updatedAt
LocalDateTime deletedAt
```

`groupId` は、Entityでは `IdolGroup group` として関連を表現する。

---

## goal | Goal

```text
UUID goalId
String goalName
LocalDate goalDeadline
GoalType type
GoalStatus status
User user
LocalDateTime createdAt
LocalDateTime updatedAt
LocalDateTime deletedAt
```

`userId` は、Entityでは `User user` として関連を表現する。

---

## project | Project

```text
UUID projectId
String projectName
LocalDate projectDeadline
ProjectStatus status
ProjectPeriod period
Goal goal
LocalDateTime createdAt
LocalDateTime updatedAt
LocalDateTime deletedAt
```

`goalId` は、Entityでは `Goal goal` として関連を表現する。

---

## task | Task

```text
UUID taskId
String taskName
TaskStatus status
Project project
String instruction
Integer priority
LocalDate taskDeadline
User user
LocalDateTime createdAt
LocalDateTime updatedAt
LocalDateTime deletedAt
```

`projectId` は `Project project`、`userId` は `User user` として関連を表現する。

---

## research | Research

```text
UUID researchId
String researchName
LocalDate startDate
LocalDate deadlineDate
String hypothesis
Project project
LocalDateTime createdAt
LocalDateTime updatedAt
LocalDateTime deletedAt
```

`projectId` は、Entityでは `Project project` として関連を表現する。

---

## favorite_activity | FavoriteActivity

```text
UUID favoriteActivityId
String name
ActivityType type
Idol idol
LocalDateTime actDate
String location
Integer cost
String memo
User user
LocalDateTime createdAt
LocalDateTime updatedAt
LocalDateTime deletedAt
```

`idolId` は `Idol idol`、`userId` は `User user` として関連を表現する。

---

## audit_log | AuditLog

```text
UUID auditLogId
String tableName
UUID recordId
AuditAction action
JsonNode oldData
JsonNode newData
LocalDateTime createdAt
```

`old_data` / `new_data` は PostgreSQL の `JSONB` に対応するJava側の型として `JsonNode` を使用する想定。
