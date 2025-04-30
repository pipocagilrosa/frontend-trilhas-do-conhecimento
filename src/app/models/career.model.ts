import { Course } from "./course.module"

export class Career {
    id?: string
    index?: number
    area?: string
    description?: string
    contentImage?: string
    title?: string
    subTitle?: string
    content?: string
    image?: string
    contentTitle?: string
    contentSubtitle?: string
    categories?: Array<Course>
}