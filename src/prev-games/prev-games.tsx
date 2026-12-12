import * as React from "react";
import { useTranslation } from "react-i18next";

import { Container } from "../material/container";
import List from "@mui/material/List";
import Typography from "@mui/material/Typography";
import { useAppDispatch, useAppSelector } from "../hooks";
import { NoPrevGamePlaceholder } from "./no-prev-game-placeholder";
import { PrevGame } from "./prev-game";
import { ResetModal } from "./reset-modal";
import { GameModal } from "./game-modal";
import { replaceCurrentGameAction } from "../score-input/actions/replace-current-game";
import { deleteGameAction } from "./actions/delete-game";
import { showGameModalAction } from "./actions/game-modal";
import { havePrevGamesSelector } from "./selectors/have-prev-games";
import { reversedPrevGamesSelector } from "./selectors/reversed-prev-games";
import { PrevGameEntry } from "./types";
import { styled } from "@mui/material/styles";

const PrevGameContainer = styled("div")({
  marginTop: "1em",
});

export function PrevGames() {
  const { t } = useTranslation();
  const currentGame = useAppSelector((state) => state.currentGame);
  const havePrevGame = useAppSelector(havePrevGamesSelector);
  const prevGames = useAppSelector(reversedPrevGamesSelector);
  const dispatch = useAppDispatch();
  const del = (index: number) => dispatch(deleteGameAction(index));
  const show = (index: number) => dispatch(showGameModalAction(index));
  const load = (entry: PrevGameEntry | null) =>
    dispatch(replaceCurrentGameAction(entry));

  const makeDel = (reversedIndex: number) => {
    return () => {
      const index = prevGames.length - reversedIndex - 1;
      const entry = prevGames[reversedIndex];
      if (currentGame && currentGame.id === entry.id) {
        load(null);
      }
      del(index);
    };
  };

  const makeDetails = (reversedIndex: number) => {
    return () => {
      const index = prevGames.length - reversedIndex - 1;
      show(index);
    };
  };

  if (havePrevGame) {
    return (
      <Container>
        <PrevGameContainer>
          <Typography variant="h4" gutterBottom>
            {t("Click on an entry for details")}
          </Typography>
          <List>
            {prevGames.map((prevGame, index) => (
              <PrevGame
                key={`prev-game-${index}`}
                game={prevGame}
                requestDetail={makeDetails(index)}
                requestDelete={makeDel(index)}
              />
            ))}
          </List>
        </PrevGameContainer>
        <GameModal />
        <ResetModal />
      </Container>
    );
  }

  return <NoPrevGamePlaceholder />;
}
