"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const ClientRegistry_1 = require("@civ-clone/core-client/ClientRegistry");
const GameResultRegistry_1 = require("@civ-clone/core-turn-based-game/GameResultRegistry");
const PlayerRegistry_1 = require("@civ-clone/core-player/PlayerRegistry");
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const Turn_1 = require("@civ-clone/core-turn-based-game/Turn");
const Criterion_1 = require("@civ-clone/core-rule/Criterion");
const Defeated_1 = require("@civ-clone/core-player/Rules/Defeated");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const endGame_1 = require("@civ-clone/core-turn-based-game/lib/endGame");
const isHuman_1 = require("@civ-clone/base-difficulty/lib/isHuman");
const getRules = (clientRegistry = ClientRegistry_1.instance, gameResultRegistry = GameResultRegistry_1.instance, ruleRegistry = RuleRegistry_1.instance, turn = Turn_1.instance, playerRegistry = PlayerRegistry_1.instance) => [
    // A person's civilization destroyed ends the game, once no other person is left in it (OpenCiv2 `src/auto/civ.cpp`
    //  `civ_check_destroyed`, richardpenman/civ2@49f26ec, game over reason 4).
    new Defeated_1.default('civ2-game-end:player/defeated/destroyed', new Criterion_1.default((player) => (0, isHuman_1.default)(player, clientRegistry)), 
    // With several people in the game, it goes on for the others: it ends when the last of them is destroyed.
    new Criterion_1.default((player) => !playerRegistry
        .entries()
        .some((other) => other !== player && (0, isHuman_1.default)(other, clientRegistry))), new Effect_1.default(() => {
        (0, endGame_1.default)('destroyed', null, gameResultRegistry, ruleRegistry, turn);
    })),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=defeated.js.map