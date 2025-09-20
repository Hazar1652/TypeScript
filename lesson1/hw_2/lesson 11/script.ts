type Recipe = {
    id: number;
    name: string;
    ingredients: string[];
};

type RecipesResponse = {
    recipes: Recipe[];
};
fetch('https://dummyjson.com/recipes')
    .then(res => res.json())
    .then((recipesObject: RecipesResponse):void => {
        const { recipes } = recipesObject;
        console.log(recipes);

        for (const recipe of recipes) {
            let recipeDiv: HTMLDivElement = document.createElement('div');
            recipeDiv.classList.add('recipe');

            let title: HTMLHeadingElement = document.createElement('h3');
            title.textContent = recipe.name;
            recipeDiv.appendChild(title);

            let ul: HTMLUListElement = document.createElement('ul');
            for (const ingredient of recipe.ingredients) {
                let li: HTMLLIElement = document.createElement('li');
                li.textContent = ingredient;
                ul.appendChild(li);
            }
            recipeDiv.appendChild(ul);

            document.body.appendChild(recipeDiv);
        }
    });
