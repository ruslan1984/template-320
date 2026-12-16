# Wallet

Backend for a wallet: NestJS + Prisma + GraphQL + Docker.

## Getting started

```bash
docker compose up  		# start
docker compose down     # stop
```

working without VPN

```bash
http://localhost:3917/graphql	#replica 1
http://localhost:3918/graphql	#replica 2
```

**------- Alice -------**

request

```bash
query Query {
  userList(name: "Alice") {
    id
    name
  }
}
```

response

```bash
{
	"data": {
		"userList": [
			{
				"id": 1,
				"name": "Alice"
			},
			{
				"id": 10,
				"name": "Alice Jr"
			}
		]
	}
}
```

Alice id = **1**

request for Alice

```bash
query Query {
  userWallet(id: 1) {
    id
    name
    accounts {
      balance
      available
      currency
      transactions {
        incoming {
          id
          amount
        }
        outgoing {
          id
          amount
        }
      }
    }
    monthlyStats {
      month
      accounts {
        id
        income
        expense
        count
      }
    }
  }
}
```

respose for Alice

```bash
{
  "data": {
    "userWallet": {
      "id": 1,
      "name": "Alice",
      "accounts": [
        {
          "balance": 5726.01,
          "available": 5275.34,
          "currency": "USD",
          "transactions": {
            "incoming": [
              {
                "id": 1,
                "amount": 2500.1
              },
              {
                "id": 2,
                "amount": 0.1
              },
              {
                "id": 7,
                "amount": 2500.1
              },
              {
                "id": 9,
                "amount": 50
              },
              {
                "id": 12,
                "amount": 0.3
              },
              {
                "id": 13,
                "amount": 49.99
              },
              {
                "id": 18,
                "amount": 75.25
              },
              {
                "id": 21,
                "amount": 100
              },
              {
                "id": 27,
                "amount": 1000
              },
              {
                "id": 28,
                "amount": 2500.1
              },
              {
                "id": 31,
                "amount": 500
              },
              {
                "id": 32,
                "amount": 200
              },
              {
                "id": 3,
                "amount": 0.2
              },
              {
                "id": 71,
                "amount": 2.33
              }
            ],
            "outgoing": [
              {
                "id": 4,
                "amount": 45.67
              },
              {
                "id": 5,
                "amount": 45.67
              },
              {
                "id": 6,
                "amount": 1000
              },
              {
                "id": 8,
                "amount": 199.99
              },
              {
                "id": 10,
                "amount": 20
              },
              {
                "id": 11,
                "amount": 12.34
              },
              {
                "id": 14,
                "amount": 33.33
              },
              {
                "id": 15,
                "amount": 33.33
              },
              {
                "id": 16,
                "amount": 33.33
              },
              {
                "id": 17,
                "amount": 150
              },
              {
                "id": 19,
                "amount": 1100
              },
              {
                "id": 22,
                "amount": 300
              },
              {
                "id": 23,
                "amount": 80
              },
              {
                "id": 24,
                "amount": 64.5
              },
              {
                "id": 25,
                "amount": 25
              },
              {
                "id": 26,
                "amount": 25
              },
              {
                "id": 29,
                "amount": 9.97
              }
            ]
          }
        }
      ],
      "monthlyStats": {
        "month": "2026-12",
        "accounts": [
          {
            "id": 1,
            "income": 2.33,
            "expense": 9.97,
            "count": -7.640000000000001
          }
        ]
      }
    }
  }
}
```

**------- Bob -------**

request

```bash
query Query {
  userList(name: "Bob") {
    id
    name
  }
}
```

response

```bash
{
	"data": {
		"userList": [
			{
				"id": 2,
				"name": "Bob"
			}
		]
	}
}
```

Bob id = **2**

request for Bob

```bash
query Query {
  userWallet(id: 2) {
    id
    name
    accounts {
      balance
      available
      currency
      transactions {
        incoming {
          id
          amount
        }
        outgoing {
          id
          amount
        }
      }
    }
    monthlyStats {
      month
      accounts {
        id
        income
        expense
        count
      }
    }
  }
}
```

respose for Bob

```bash
{
  "data": {
    "userWallet": {
      "id": 2,
      "name": "Bob",
      "accounts": [
        {
          "balance": 501.23,
          "available": 301.23,
          "currency": "USD",
          "transactions": {
            "incoming": [
              {
                "id": 6,
                "amount": 1000
              },
              {
                "id": 30,
                "amount": 1.23
              }
            ],
            "outgoing": [
              {
                "id": 31,
                "amount": 500
              },
              {
                "id": 32,
                "amount": 200
              }
            ]
          }
        }
      ],
      "monthlyStats": {
        "month": "2026-12",
        "accounts": [
          {
            "id": 2,
            "income": 0,
            "expense": 0,
            "count": 0
          }
        ]
      }
    }
  }
}
```

**------- Charlie -------**

request

````bash
query Query {
  userList(name: "Charlie") {
    id
    name
  }
}```

response
```bash
{
	"data": {
		"userList": [
			{
				"id": 3,
				"name": "Charlie"
			}
		]
	}
}
````

Charlie id = **3**

request for Charlie

```bash
query Query {
	userWallet(id: 3) {
		id
		name
		accounts {
			balance
			available
			currency
			transactions {
				incoming {
					id
					amount
				}
				outgoing {
					id
					amount
				}
			}
		}
		monthlyStats {
			month
			accounts {
				id
				income
				expense
				count
			}
		}

	}
}

```

respose for Charlie

```bash
{
  "data": {
    "userWallet": {
      "id": 3,
      "name": "Charlie",
      "accounts": [
        {
          "balance": 972.62,
          "available": 972.62,
          "currency": "EUR",
          "transactions": {
            "incoming": [
              {
                "id": 20,
                "amount": 1012
              },
              {
                "id": 36,
                "amount": 19.99
              },
              {
                "id": 37,
                "amount": 0.7
              }
            ],
            "outgoing": [
              {
                "id": 33,
                "amount": 19.99
              },
              {
                "id": 34,
                "amount": 19.99
              },
              {
                "id": 35,
                "amount": 19.99
              },
              {
                "id": 38,
                "amount": 0.1
              },
              {
                "id": 39,
                "amount": 500
              }
            ]
          }
        },
        {
          "balance": 1047.23,
          "available": 927.23,
          "currency": "USD",
          "transactions": {
            "incoming": [
              {
                "id": 41,
                "amount": 250
              },
              {
                "id": 58,
                "amount": 1000
              },
              {
                "id": 62,
                "amount": 120
              }
            ],
            "outgoing": [
              {
                "id": 42,
                "amount": 125
              },
              {
                "id": 59,
                "amount": 77.77
              },
              {
                "id": 60,
                "amount": 120
              },
              {
                "id": 61,
                "amount": 120
              },
              {
                "id": 63,
                "amount": 5000
              }
            ]
          }
        },
        {
          "balance": 0,
          "available": 0,
          "currency": "GBP",
          "transactions": {
            "incoming": [
              {
                "id": 64,
                "amount": 300
              },
              {
                "id": 65,
                "amount": 300
              }
            ],
            "outgoing": []
          }
        }
      ],
      "monthlyStats": {
        "month": "2026-12",
        "accounts": [
          {
            "id": 3,
            "income": 0,
            "expense": 0,
            "count": 0
          },
          {
            "id": 8,
            "income": 0,
            "expense": 0,
            "count": 0
          },
          {
            "id": 9,
            "income": 0,
            "expense": 0,
            "count": 0
          }
        ]
      }
    }
  }
}
```

**------- incoming -------**

```bash
mutation {
	incoming(
		accountTo: 1,
		amount:20
	)
	{
		id
	}
}

```

**------- outgoing -------**

```bash
mutation {
	outgoing(
		accountFrom: 1,
		amount:5
	)
	{
		id
	}
}
```

**------- move -------**

```bash
mutation {
	move(
		accountFrom: 1,
		accountTo: 2,
		amount:8
	)
	{
		id
	}
}
```
