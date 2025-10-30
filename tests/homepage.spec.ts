import { test, expect } from '@playwright/test';
import { Homepage } from '../pages/homepage';
import { normalize } from 'path';

let homepage: Homepage;

test.beforeEach(async ({ page }) => {
    homepage = new Homepage(page)
    await page.goto('./');
});

const TEST_VARIABLES = {
    MONSTER_CREATION:{
        VALID_DATA:{
            name: 'Goblin',
            hp: '100',
            attack: '15',
            defense: '20',
            speed: '30',
        },
        INCORRECT_DATA:{
            name: '12345',
            hp: '-50',
            attack: 'abc',
            defense: '!!!',
            speed: 'fast',
        },
        LIMIT_TESTING:{
            name: 'A'.repeat(101),
            hp: '9'.repeat(101),
            attack: '9'.repeat(101),
            defense: '9'.repeat(101),
            speed: '9'.repeat(101),
        },
        EXPECTED_MESSAGES:{
            ERROR_MESSAGES:{
                required_fields: 'All fields are required',
                invalid_number: 'Please enter a valid number'
            },
            SUCCESS_MESSAGES:{

            },
            MONSTER_CARDS_MESSAGES:{
                no_monsters: 'There are no monsters',
                your_monsters: 'Your Monsters',
            }
        }
    }
};

test.describe( 'View Monsters', () => {
    test('Test #1 - Image Validation ', async ({ }) => {

        const monsterList = await homepage.getMonsterList();

        for( const monster of monsterList) {
            const img = monster.locator('img');
            await expect(img).toHaveAttribute('src')
        }

    });

});

test.describe( 'Monster Creation', () => {
    test('Test #1 - Valid Creation ', async ({ page }) => {

        let monsterBottomSection = await homepage.getLocatorByTestID(page, homepage.HOMEPAGE_CONSTANTS.MONSTER_CARDS.DISPLAY.section_title);
        expect(monsterBottomSection).toHaveText(TEST_VARIABLES.MONSTER_CREATION.EXPECTED_MESSAGES.MONSTER_CARDS_MESSAGES.no_monsters);

        const monsterList = await homepage.getMonsterList();
        await homepage.clickElement(page, monsterList[0]);

        await homepage.createMonster(TEST_VARIABLES.MONSTER_CREATION.VALID_DATA);

        expect(monsterBottomSection).toHaveText(TEST_VARIABLES.MONSTER_CREATION.EXPECTED_MESSAGES.MONSTER_CARDS_MESSAGES.your_monsters);

        const createdMonsterCard = await homepage.getMonsterCards();
        await homepage.validateMonsterCard(createdMonsterCard, TEST_VARIABLES.MONSTER_CREATION.VALID_DATA);

    });

    test('Test #2 - Incorrect Data ', async ({ page }) => {

        const monsterList = await homepage.getMonsterList();
        await homepage.clickElement(page, monsterList[0]);

        await homepage.createMonster(TEST_VARIABLES.MONSTER_CREATION.INCORRECT_DATA,1 , false);

        const errorMessage = await homepage.getLocatorByTestID(page, homepage.HOMEPAGE_CONSTANTS.ERROR_MESSAGES.error_message);
        await expect(errorMessage).toHaveText(TEST_VARIABLES.MONSTER_CREATION.EXPECTED_MESSAGES.ERROR_MESSAGES.invalid_number);

    });

    test('Test #3 - Empty Required Fields ', async ({ page }) => {

        await homepage.clickElement(page, homepage.HOMEPAGE_CONSTANTS.INPUT_FIELDS.create_button);
        const errorMessage = await homepage.getLocatorByTestID(page, homepage.HOMEPAGE_CONSTANTS.ERROR_MESSAGES.error_message);
        await expect(errorMessage).toHaveText(TEST_VARIABLES.MONSTER_CREATION.EXPECTED_MESSAGES.ERROR_MESSAGES.required_fields);

    });

    test('Test #4 - Limit Testing', async ({ page }) => {
        const monsterList = await homepage.getMonsterList();
        await homepage.clickElement(page, monsterList[0]);

        await homepage.createMonster(TEST_VARIABLES.MONSTER_CREATION.LIMIT_TESTING, 1 , false);

        const errorMessage = await homepage.getLocatorByTestID(page, homepage.HOMEPAGE_CONSTANTS.ERROR_MESSAGES.error_message);
        await expect(errorMessage).toHaveText(TEST_VARIABLES.MONSTER_CREATION.EXPECTED_MESSAGES.ERROR_MESSAGES.invalid_number);

    });

    test('Test #5 - Multiple Creation', async ({ page }) => {
        
        const monsterList = await homepage.getMonsterList();
        await homepage.clickElement(page, monsterList[0]);

        await homepage.createMonster(TEST_VARIABLES.MONSTER_CREATION.VALID_DATA, 3);

        const createdMonsterCard = await homepage.getMonsterCards();
        await homepage.validateMonsterCard(createdMonsterCard, TEST_VARIABLES.MONSTER_CREATION.VALID_DATA);
    });

});

test.describe( 'Delete Monster', () => {
    test('Test #1 - Valid delete ', async ({ page }) => {

        await homepage.createMonster(TEST_VARIABLES.MONSTER_CREATION.VALID_DATA);
        const monsterCards = await homepage.getMonsterCards();

        let monsterBottomSection = await homepage.getLocatorByTestID(page, homepage.HOMEPAGE_CONSTANTS.MONSTER_CARDS.DISPLAY.section_title);
        expect(monsterBottomSection).toHaveText(TEST_VARIABLES.MONSTER_CREATION.EXPECTED_MESSAGES.MONSTER_CARDS_MESSAGES.your_monsters);

        await homepage.deleteMonster(monsterCards);

        expect(monsterBottomSection).toHaveText(TEST_VARIABLES.MONSTER_CREATION.EXPECTED_MESSAGES.MONSTER_CARDS_MESSAGES.no_monsters);
    
    });

    test('Test #1 - Multiple Delete ', async ({ page }) => {

        await homepage.createMonster(TEST_VARIABLES.MONSTER_CREATION.VALID_DATA, 3);
        const monsterCards = await homepage.getMonsterCards();

        let monsterBottomSection = await homepage.getLocatorByTestID(page, homepage.HOMEPAGE_CONSTANTS.MONSTER_CARDS.DISPLAY.section_title);
        expect(monsterBottomSection).toHaveText(TEST_VARIABLES.MONSTER_CREATION.EXPECTED_MESSAGES.MONSTER_CARDS_MESSAGES.your_monsters);

        await homepage.deleteMonster(monsterCards);

        expect(monsterBottomSection).toHaveText(TEST_VARIABLES.MONSTER_CREATION.EXPECTED_MESSAGES.MONSTER_CARDS_MESSAGES.no_monsters);
    });
});

test.describe( 'Favorite Monster', () => {
    test('Test #1 - Valid Favorite', async ({ page }) => {

        await homepage.createMonster(TEST_VARIABLES.MONSTER_CREATION.VALID_DATA);

        let favoriteButton = await homepage.getLocatorByTestID(page, homepage.HOMEPAGE_CONSTANTS.MONSTER_CARDS.ACTIONS.favorite_button);
        await expect(favoriteButton).toBeVisible();
        await expect(favoriteButton).toHaveAttribute('style', 'color: rgba(0, 0, 0, 0.6);');

        await homepage.clickElement(page, favoriteButton);
        await expect(favoriteButton).toHaveAttribute('style', 'color: red;');
    });
});