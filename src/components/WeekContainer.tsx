import { FC } from 'react';
import { LifeWeeks } from '../lifeWeeks';
import { WeekBox, WeekState } from './WeekBox';
import { XAxisValues } from './XAxisValues';
import { YAxisValues } from './YAxisValues';

type WeekContainerProps = {
    weeks: LifeWeeks;
    years: number;
}

const stateFor = (index: number, { lived, current }: LifeWeeks): WeekState => {
    if (index === current) return "current";
    return index < lived ? "lived" : "unlived";
};

export const WeekContainer: FC<WeekContainerProps> = ({ weeks, years }) => (
    <div className={"DisplayFlex"}>
        <XAxisValues />
        <div className="YAxisContainer">
            <YAxisValues length={years} />
            <div className={"WeekContainer"}>
                {Array.from({ length: weeks.total }, (_, index) =>
                    <WeekBox key={index} state={stateFor(index, weeks)} />
                )}
            </div>
        </div>
    </div>
);
