import { FC, ReactNode } from 'react'
import JobCard from '@/components/JobCard/JobCard'
import { Card, CardContent, Container, Link, Stack, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'
import job from '@/routes/JobBoard/jobs.json'
import JobData from '@/types/JobListing'

const JobBoard: FC = () => {
    const { t } = useTranslation()

    const jobs: JobData[] = job
    const jobGrid: ReactNode[] = []
    jobs.forEach((jobDescription) => {
        jobGrid.push(<JobCard key={jobDescription.company + jobDescription.title} job={jobDescription} />)
    })

    return <Container style={{ padding: 32 }} aria-label="job-board-container">
        <Stack spacing={4}>
            <Typography variant="h1">{t('job.title')}</Typography>
            {jobs.length === 0
                ? <Card sx={{ bgcolor: 'primary.dark', width: '100%' }} data-testid="job-empty-card">
                    <CardContent>
                        <Typography>
                            {t('job.emptyPrompt')}{' '}
                            <Link href="https://forms.gle/G412LwzsrqY9ZrxS6" target="_blank"
                                rel="noopener noreferrer"
                                color="inherit"
                                sx={{ display: { xs: 'block', md: 'inline' } }}>
                                {t('job.emptyCta')}
                            </Link>
                        </Typography>
                    </CardContent>
                </Card>
                : jobGrid}
        </Stack>
    </Container>
}

export default JobBoard
