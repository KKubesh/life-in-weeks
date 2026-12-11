export type WeekState = "lived" | "current" | "unlived";

type WeekBoxProps = {
    state: WeekState;
}

const classNames: Record<WeekState, string> = {
    lived: "SolidBox",
    current: "CurrentBox",
    unlived: "EmptyBox",
};

export const WeekBox: React.FC<WeekBoxProps> = ({ state }) => (
    <div className={classNames[state]} title={state === "current" ? "This week" : undefined} />
);
