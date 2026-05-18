const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://user_movie:Movie123@clusterkarla.ncl29y6.mongodb.net/?appName=ClusterKarla";
const client = new MongoClient(uri);

async function seedDB() {
  try {
    await client.connect();
    const db = client.db("moviestream");

    //await db.dropDatabase();

    await db.collection("customers").deleteMany({});
    await db.collection("movie").deleteMany({});
    await db.collection("sales").deleteMany({});

    //  CUSTOMERS
    const customers = [
      {
        _id: 101,
        name: { first: "Paola", last: "Gonzalez" },
        email: "paola@email.com",
        contact: {
          street_address: "Calle Hidalgo 123",
          city: "San Luis Potosí",
          state: "SLP",
          country: "México"
        },
        demographics: {
          age: 21,
          gender: "F",
          income: 15000,
          education: "University",
          household_size: 3
        },
        account: { credit_balance: 200, yrs_customer: 3 },
        survey: {
          completed: true,
          would_recommend: true,
          preferred_device: "mobile"
        }
      },
      {
        _id: 102,
        name: { first: "Luis", last: "Martínez" },
        email: "luis@mail.com",
        contact: {
          street_address: "Av. Reforma 456",
          city: "CDMX",
          state: "CDMX",
          country: "México"
        },
        demographics: {
          age: 28,
          gender: "M",
          income: 22000,
          education: "Bachelor",
          household_size: 2
        },
        account: { credit_balance: 500, yrs_customer: 5 },
        survey: {
          completed: true,
          would_recommend: false,
          preferred_device: "tv"
        }
      }
    ];

    // el resto de usuarios 
    for (let i = 103; i <= 115; i++) {
      customers.push({
        _id: i,
        name: { first: `User${i}`, last: "Test" },
        email: `user${i}@mail.com`,
        contact: {
          street_address: "Dirección genérica",
          city: "Monterrey",
          state: "NL",
          country: "México"
        },
        demographics: {
          age: 20 + (i % 10),
          gender: i % 2 === 0 ? "F" : "M",
          income: 12000 + i * 500,
          education: "Bachelor",
          household_size: 3
        },
        account: { credit_balance: 100 * i, yrs_customer: i % 5 },
        survey: {
          completed: true,
          would_recommend: true,
          preferred_device: "mobile"
        }
      });
    }

    await db.collection("customers").insertMany(customers);

    // MOVIES
    const movies = [
      {
        _id: 1,
        title: "Inception",
        year: 2010,
        runtime: 148,
        rating: 8.8,
        genres: ["Action", "Science Fiction", "Thriller"],
        actors: [
          { name: "Leonardo DiCaprio", role: "Cobb" },
          { name: "Joseph Gordon-Levitt", role: "Arthur" },
          { name: "Elliot Page", role: "Ariadne" }
        ],
        financials: {
          budget: 160000000,
          gross: 829895144,
          list_price: 12
        },
        stats: {
          views: 5000000,
          awards: ["Oscar - Best Cinematography"]
        },
        audit: [
          { price_old: 10, price_new: 12, date: "2024-01-01" }
        ]
      },
      {
        _id: 2,
        title: "The Dark Knight",
        year: 2008,
        runtime: 152,
        rating: 9.0,
        genres: ["Action", "Drama"],
        actors: [
          { name: "Christian Bale", role: "Batman" },
          { name: "Heath Ledger", role: "Joker" }
        ],
        financials: {
          budget: 185000000,
          gross: 1005000000,
          list_price: 14
        },
        stats: {
          views: 6000000,
          awards: ["Oscar - Best Supporting Actor"]
        },
        audit: []
      }
    ];

    // 20 películas
    const extraMovies = [
      "Interstellar",
      "Titanic",
      "Avatar",
      "Gladiator",
      "The Matrix",
      "Avengers: Endgame",
      "Joker",
      "Parasite",
      "Whiplash",
      "Fight Club",
      "Forrest Gump",
      "The Godfather",
      "Pulp Fiction",
      "The Shawshank Redemption",
      "Spider-Man",
      "Doctor Strange",
      "Black Panther",
      "Dune"
    ];

    extraMovies.forEach((title, index) => {
      movies.push({
        _id: index + 3,
        title,
        year: 2000 + index,
        runtime: 120,
        rating: 8.0,
        genres: ["Drama"],
        actors: [],
        financials: {
          budget: 100000000,
          gross: 500000000,
          list_price: 10
        },
        stats: { views: 1000000, awards: [] },
        audit: []
      });
    });

    await db.collection("movie").insertMany(movies);

    // SALES 
    const sales = [
      {
        _id: 9001,
        user_id: 101,
        movie_id: 1,
        watch: {
          date: "2025-05-01",
          device: "mobile",
          os: "iOS"
        },
        payment: {
          method: "card",
          price: 12,
          discount: 2
        }
      },
      {
        _id: 9002,
        user_id: 102,
        movie_id: 2,
        watch: {
          date: "2025-05-02",
          device: "tv",
          os: "Android TV"
        },
        payment: {
          method: "paypal",
          price: 14,
          discount: 0
        }
      }
    ];

    // ventas de pelis 
    let id = 9003;
    for (let u = 101; u <= 115; u++) {
      sales.push({
        _id: id++,
        user_id: u,
        movie_id: (u % 20) + 1,
        watch: {
          date: "2025-05-10",
          device: "mobile",
          os: "Android"
        },
        payment: {
          method: "card",
          price: 10,
          discount: 1
        }
      });
    }

    await db.collection("sales").insertMany(sales);

    console.log("Base de datos creada");
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

seedDB();