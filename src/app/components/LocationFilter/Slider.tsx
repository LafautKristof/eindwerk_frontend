import * as Slider from "@radix-ui/react-slider";

type SliderRangeProps = {
    value: [number, number];
    onChange: (val: [number, number]) => void;
    min?: number;
    max?: number;
    step?: number;
    minDistance?: number; // optioneel: forceer minimaal verschil
};

const SliderRange: React.FC<SliderRangeProps> = ({
    value,
    onChange,
    min = 0,
    max = 100,
    step = 1,
    minDistance = 0, // bijv. 2
}) => {
    const handleChange = ([newMin, newMax]: [number, number]) => {
        if (minDistance > 0 && newMax - newMin < minDistance) {
            // corrigeer naar minimaal bereik
            if (newMin === value[0]) {
                newMax = newMin + minDistance;
                if (newMax > max) return;
            } else {
                newMin = newMax - minDistance;
                if (newMin < min) return;
            }
        }
        onChange([newMin, newMax]);
    };

    return (
        <Slider.Root
            className="relative flex w-full touch-none select-none items-center h-5"
            value={value}
            onValueChange={handleChange}
            min={min}
            max={max}
            step={step}
        >
            <Slider.Track className="bg-gray-200 relative grow rounded-full h-2">
                <Slider.Range className="absolute bg-blue-500 rounded-full h-full" />
            </Slider.Track>
            <Slider.Thumb className="block w-4 h-4 bg-yellow-600 rounded-full shadow-md" />
            <Slider.Thumb className="block w-4 h-4 bg-blue-600 rounded-full shadow-md" />
        </Slider.Root>
    );
};

export default SliderRange;
