import { FC } from 'react';

type YAxisValuesProps = {
    length: number;
}

export const YAxisValues: FC<YAxisValuesProps> = ({ length }) => {
    const ticks = Array.from({ length: Math.ceil(length / 5) }, (_, i) => i * 5);
    return (
        <div className="YAxisValues">
            {ticks.map((tick) =>
                <div key={`yAxisTick-${tick}`} className="YAxisValue">
                    {tick}
                </div>
            )}
        </div>
    )
};
