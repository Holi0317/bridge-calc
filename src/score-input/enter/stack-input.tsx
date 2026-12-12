import * as React from "react";
import { useTranslation } from "react-i18next";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { Dropdown } from "../../material/dropdown";
import { GameStage } from "../game-stage";
import { stageSelector } from "../selectors/stage";
import { namesSelector } from "../selectors/names";
import { bidSelector } from "../selectors/bid";
import { winSelector } from "../selectors/win";
import { playerOrderSelector } from "../selectors/player-order";
import { stackInputValidatorWithProps } from "./stack-input-validator";
import { bidStackInputSourceSelector } from "../selectors/bid-stack-input-source";
import { winStackInputSourceSelector } from "../selectors/win-stack-input-source";
import { setBidAction } from "../actions/set-bid";
import { setWinAction } from "../actions/set-win";
import { useAppSelector, useAppDispatch } from "../../hooks";

const TableContainer = styled("div")({
  overflowX: "auto",
  overflowY: "hidden",
});

const Table = styled("table")({
  tableLayout: "fixed",
  whiteSpace: "nowrap",
  "& tr": {
    height: "3.5em",
  },
});

const Head = styled("thead")({
  "& th": {
    textAlign: "left",
    width: "300px",
    minWidth: "100px",
    display: "table-cell",
    fontWeight: "bold",
    fontSize: "16px",
  },
});

const Body = styled("tbody")({
  "& .MuiSelect-select": {
    minWidth: 150,
  },
  "& td": {
    width: "300px",
    minWidth: "100px",
  },
  "& td:first-of-type": {
    paddingRight: "0.5em",
    display: "table-cell",
    fontSize: "16px",
    fontWeight: 400,
  },
});

export function StackInput() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const bidDisabled = useAppSelector(
    (state) => stageSelector(state) !== GameStage.waitingBid,
  );
  const winDisabled = useAppSelector(
    (state) => stageSelector(state) !== GameStage.waitingWin,
  );
  const playerOrder = useAppSelector(playerOrderSelector);
  const bid = useAppSelector(bidSelector);
  const win = useAppSelector(winSelector);
  const names = useAppSelector(namesSelector);
  const error = useAppSelector((state) =>
    stackInputValidatorWithProps(state, t),
  );
  const bidStackInput = useAppSelector(bidStackInputSourceSelector);
  const winStackInput = useAppSelector(winStackInputSourceSelector);

  const setBid = (playerID: string) => {
    return (value: number) => {
      dispatch(
        setBidAction({
          ...bid,
          [playerID]: value,
        }),
      );
    };
  };

  const setWin = (playerID: string) => {
    return (value: number) => {
      dispatch(
        setWinAction({
          ...win,
          [playerID]: value,
        }),
      );
    };
  };

  return (
    <TableContainer>
      <Table>
        <Head>
          <tr>
            <th />
            {playerOrder.map((playerID) => (
              <Typography component="th" key={playerID}>
                {names[playerID]}
              </Typography>
            ))}
          </tr>
        </Head>
        <Body>
          <tr>
            <Typography component="td">{t("Bid")}</Typography>
            {playerOrder.map((playerID) => (
              <td key={playerID}>
                <Dropdown
                  value={bid[playerID]}
                  source={bidStackInput[playerID]}
                  label={t("Bid for {{name}}", { name: names[playerID] })}
                  disabled={bidDisabled}
                  error={error.bid[playerID]}
                  onChange={setBid(playerID)}
                />
              </td>
            ))}
          </tr>

          <tr>
            <Typography component="td">{t("Win")}</Typography>
            {playerOrder.map((playerID) => (
              <td key={playerID}>
                <Dropdown
                  value={win[playerID] == null ? "" : win[playerID]}
                  source={winStackInput[playerID]}
                  label={t("Win for {{name}}", { name: names[playerID] })}
                  disabled={winDisabled}
                  error={error.win[playerID]}
                  onChange={setWin(playerID)}
                />
              </td>
            ))}
          </tr>
        </Body>
      </Table>
    </TableContainer>
  );
}
