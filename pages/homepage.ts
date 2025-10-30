import { Utils } from './utils';
import { Page, Locator, expect } from '@playwright/test'

export class Homepage extends Utils {
    constructor (public page: Page) {
        super();
    }

    HOMEPAGE_CONSTANTS = {
        MONSTER_LIST_SECTION: {
            MONSTER_ALL: /^monster-\d+$/,
        },
        INPUT_FIELDS:{
            name: 'monster-name',
            hp: 'hp-value',
            attack: 'attack-value',
            defense: 'defense-value',
            speed: 'speed-value',
            create_button: 'btn-create-monster',
        },
        MONSTER_CARDS:{
            DISPLAY:{
                section_title: 'dynamic-title',
                card: 'monster-card',
                monster_name: 'card-monster-name',
                monster_image: 'monster-image',
            },
            STATS:{
                hp:'card-monster-hp',
                attack: 'card-monster-attack',
                defense: 'card-monster-defense',
                speed: 'card-monster-speed',
            },
            ACTIONS:{
                delete_button: 'btn-delete',
                favorite_button: 'favorite-btn',
            },
        },
        ERROR_MESSAGES:{
            error_message: 'alert-required-fields',
        }
    } as const;


    async getMonsterList() {
        try{
            const allLocators = (await this.getLocatorByTestID(this.page, this.HOMEPAGE_CONSTANTS.MONSTER_LIST_SECTION.MONSTER_ALL));
            return allLocators.all();
        } catch (error) {
            throw new Error(`Failed to get monsters: ${error instanceof Error? error.message: String(error)}`)
        }

    }

    async getMonsterCards() {
        try{
            const allLocators = (await this.getLocatorByTestID(this.page, this.HOMEPAGE_CONSTANTS.MONSTER_CARDS.DISPLAY.card));
            return allLocators.all();
        } catch (error) {
            throw new Error(`Failed to get monster cards: ${error instanceof Error? error.message: String(error)}`)
        }
    }

    async createMonster(monsterData: object, iterations: number = 1, shouldClickButton: boolean = true): Promise<void> {
        try {
            for(let i = 0; i < iterations; i++) {
                const fields = Object.keys(monsterData);

                for (const field of fields) {
                    await this.fillInputField(this.page, this.HOMEPAGE_CONSTANTS.INPUT_FIELDS[field as keyof typeof this.HOMEPAGE_CONSTANTS.INPUT_FIELDS], monsterData[field as keyof typeof monsterData] as string);
                }
                
                if(shouldClickButton) {
                    await this.clickElement(this.page, this.HOMEPAGE_CONSTANTS.INPUT_FIELDS.create_button);
                }
            }
        } catch (error) {
            throw new Error(`Failed to create monster: ${error instanceof Error? error.message: String(error)}`);
        }
    };

    async validateMonsterCard(monsterCards: Locator[], expectedData: {
        name: string,
        hp: string,
        attack: string,
        defense: string,
        speed: string
    }): Promise <void> {
        try{
            const count = monsterCards.length;
            const { DISPLAY, STATS, ACTIONS } = this.HOMEPAGE_CONSTANTS.MONSTER_CARDS;

            for(let i = 0; i < count; i++) {
                const card = monsterCards[i]
                await expect(card.getByTestId(DISPLAY.monster_image)).toBeVisible();
                await expect(card.getByTestId(ACTIONS.favorite_button)).toBeVisible();
                await expect(card.getByTestId(ACTIONS.delete_button)).toBeVisible();
                await expect(card.getByTestId(DISPLAY.monster_name)).toHaveText(expectedData.name);

                const attributeFields = Object.keys(STATS);
                for(const field of attributeFields) {
                    await expect(card.getByTestId(STATS[field as keyof typeof STATS])).toHaveAttribute('aria-valuenow', expectedData [field as keyof typeof expectedData]);
                } 

            }

        } catch (error) {
            throw new Error(`Failed to validate monster card elements: ${error instanceof Error? error.message: String(error)}`)
        }
    }

    async deleteMonster(monsterCards: Locator[]): Promise <void> {
    try{
        console.log(monsterCards);
            for (let i = monsterCards.length - 1; i >= 0; i--) {
                const card = monsterCards[i];
                const deleteButton = card.getByTestId(this.HOMEPAGE_CONSTANTS.MONSTER_CARDS.ACTIONS.delete_button);
                await this.clickElement(this.page, deleteButton);
                await card.waitFor({ state: 'detached' }).catch(() => {});
            }
        } catch (error) {
            throw new Error(`Failed to delete monster: ${error instanceof Error? error.message: String(error)}`)
        }
    }
}