const MainLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className="flex">
      <div>サイドメニュー</div>
      <main>{children}</main>
    </div>
  );
};

export default MainLayout;
