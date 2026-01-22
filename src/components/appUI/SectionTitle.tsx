
interface Props {
    title: string;
}
export const SectionTitle = ({ title }: Props) => {
    return (
        <h1 className="my-12 text-3xl font-medium">{ title }</h1>
    )
}