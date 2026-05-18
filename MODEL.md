Coleción: customers
Decidí embeber todas las tablas que tengan que ver con el customer (CUSTOMER, CUSTOMER_CONTACT, CUSTOMER_DEMOGRAPHICS, CUSTOMER_EXTENSION, CUSTOMER_SURVEY) porque estas tablas representan la información de un solo customer y como siempre se consulta de manera conjunta elimina la necesidad de usar joins. En el modelo se reducen los campos repetidos como 

{
  "_id": 101,
  "name": {
    "first": "Karla",
    "last": "Rosas"
  },
  "email": "karla@email.com",

  "contact": {
    "street_address": "Calle X",
    "city": "San Luis Potosí",
    "state": "SLP",
    "country": "México"
  },

  "demographics": {
    "age": 21,
    "gender": "F",
    "income": 15000,
    "education": "University",
    "household_size": 3
  },

  "account": {
    "credit_balance": 200,
    "yrs_customer": 3
  },

  "survey": {
    "completed": true,
    "would_recommend": true,
    "preferred_device": "mobile"
  }
}

Coleción: movie
Embebí MOVIE y MOVIE_AUDIT y GENRE porque es información directamente relacionada a la película si se cambia el precio y no habrá que usar joins para saber el genero. Pero se quedará como referencia para las sales porque es muy grande el catálogo.

{
  "_id": 50,
  "title": "Inception",
  "year": 2010,
  "runtime": 120,
  "rating": 8.8,

  "genres": [
    "Action",
    "Science Fiction",
    "Thriller"
  ],

  "actors": [
    {
      "name": "Leonardo DiCaprio",
      "role": "Cobb"
    },
    {
      "name": "Joseph Gordon-Levitt",
      "role": "Arthur"
    },
    {
      "name": "Elliot Page",
      "role": "Ariadne"
    }
  ],

  "financials": {
    "budget": 160000000,
    "gross": 829895144,
    "list_price": 12
  },

  "stats": {
    "views": 5000000,
    "awards": [
      "Oscar - Best Cinematography",
      "Oscar - Best Sound Editing"
    ]
  },



  "audit": [
    {
      "price_old": 10,
      "price_new": 12,
      "date": "2024-01-01"
    }
  ]
}

Colección: sales
Junté las tablas de CUSTSALES y ACTIVITY pero no la embebí con el customer ni movies porque representa una relación de muchos a muchos y tendrá un volumen muy alto de datos.

{
  "_id": 9001,
  "user_id": 101,
  "movie_id": 50,

  "watch": {
    "date": "2025-05-01",
    "device": "mobile",
    "os": "iOS"
  },

  "payment": {
    "method": "card",
    "price": 100,
    "discount": 10
  }
}

