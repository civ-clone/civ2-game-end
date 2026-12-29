import {
  ClientRegistry,
  instance as clientRegistryInstance,
} from '@civ-clone/core-client/ClientRegistry';
import {
  GameResultRegistry,
  instance as gameResultRegistryInstance,
} from '@civ-clone/core-turn-based-game/GameResultRegistry';
import {
  PlayerRegistry,
  instance as playerRegistryInstance,
} from '@civ-clone/core-player/PlayerRegistry';
import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import {
  Turn,
  instance as turnInstance,
} from '@civ-clone/core-turn-based-game/Turn';
import Criterion from '@civ-clone/core-rule/Criterion';
import Defeated from '@civ-clone/core-player/Rules/Defeated';
import Effect from '@civ-clone/core-rule/Effect';
import Player from '@civ-clone/core-player/Player';
import endGame from '@civ-clone/core-turn-based-game/lib/endGame';
import isHuman from '@civ-clone/base-difficulty/lib/isHuman';

export const getRules = (
  clientRegistry: ClientRegistry = clientRegistryInstance,
  gameResultRegistry: GameResultRegistry = gameResultRegistryInstance,
  ruleRegistry: RuleRegistry = ruleRegistryInstance,
  turn: Turn = turnInstance,
  playerRegistry: PlayerRegistry = playerRegistryInstance
): Defeated[] => [
  // A person's civilization destroyed ends the game, once no other person is left in it (OpenCiv2 `src/auto/civ.cpp`
  //  `civ_check_destroyed`, richardpenman/civ2@49f26ec, game over reason 4).
  new Defeated(
    'civ2-game-end:player/defeated/destroyed',
    new Criterion((player: Player): boolean => isHuman(player, clientRegistry)),
    // With several people in the game, it goes on for the others: it ends when the last of them is destroyed.
    new Criterion(
      (player: Player): boolean =>
        !playerRegistry
          .entries()
          .some(
            (other: Player): boolean =>
              other !== player && isHuman(other, clientRegistry)
          )
    ),
    new Effect((): void => {
      endGame('destroyed', null, gameResultRegistry, ruleRegistry, turn);
    })
  ),
];

export default getRules;
