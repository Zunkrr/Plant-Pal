import "../css/Layout_Style.css";

/**
 *  
 *  Layout component that wraps around page content and adds fade in effect.
 * 
 */
export default function Layout({ children }) {
  return (
    <>
      <div className="page-content">{children}</div>
    </>
  );
}
