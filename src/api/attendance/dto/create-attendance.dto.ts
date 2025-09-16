import { IsNotEmpty } from "class-validator";

export class CreateAttendanceDto {
    @IsNotEmpty()
    userId: number;

    @IsNotEmpty()
    latitude: number;

    @IsNotEmpty()
    longitude: number;
}
