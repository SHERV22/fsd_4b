import express from "express";
import axios from "axios";
import path from "path";

const app = express();
const PORT = 3000;

// Serve static files
app.use(express.static("public"));

// Route to get random cocktail
app.get("/cocktail", async (req, res) => {
    try {
        const response = await axios.get(
            "https://www.thecocktaildb.com/api/json/v1/1/random.php"
        );

        const drink = response.data.drinks[0];

        const cocktailData = {
            name: drink.strDrink,
            image: drink.strDrinkThumb,
            instructions: drink.strInstructions,
            ingredients: []
        };

        for (let i = 1; i <= 15; i++) {
            if (drink[`strIngredient${i}`]) {
                cocktailData.ingredients.push({
                    ingredient: drink[`strIngredient${i}`],
                    measure: drink[`strMeasure${i}`]
                });
            }
        }

        res.json(cocktailData);
    } catch (error) {
        res.send("Error fetching cocktail");
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});