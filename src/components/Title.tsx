type TitleProps = {
  title: string;
};

const Title = ({ title }: TitleProps) => {
  return (
    <h1 className="text-2xl md:text-4xl text-center font-semibold my-10">
      {title}
    </h1>
  );
};

export default Title;
