import { Card, CardContent } from '@mui/material';

const ContentCard = ({ children, sx, ...props }) => (
  <Card
    elevation={0}
    sx={{ borderRadius: 3, boxShadow: '0px 10px 30px rgba(0,0,0,0.07)', ...sx }}
    {...props}
  >
    <CardContent>{children}</CardContent>
  </Card>
);

export default ContentCard;

